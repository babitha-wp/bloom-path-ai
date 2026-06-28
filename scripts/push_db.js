const { Pool } = require('pg');
const { Signer } = require('@aws-sdk/rds-signer');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Function to prompt for password in terminal if empty
function askPassword() {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    rl.question('Enter PostgreSQL database password: ', (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

// Read .env.local relative to this script
const envPath = path.resolve(__dirname, '../.env.local');
console.log('Reading config from:', envPath);
let envContent = '';
try {
  envContent = fs.readFileSync(envPath, 'utf8');
} catch (e) {
  console.error('Could not find .env.local file at:', envPath);
  process.exit(1);
}

const env = {};
envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) return;
  const index = trimmed.indexOf('=');
  if (index === -1) return;
  const key = trimmed.substring(0, index).trim();
  let val = trimmed.substring(index + 1).trim();
  if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
    val = val.substring(1, val.length - 1);
  }
  env[key] = val;
});

// Configure AWS credentials in process env if specified in .env.local
if (env.AWS_ACCESS_KEY_ID) {
  process.env.AWS_ACCESS_KEY_ID = env.AWS_ACCESS_KEY_ID;
}
if (env.AWS_SECRET_ACCESS_KEY) {
  process.env.AWS_SECRET_ACCESS_KEY = env.AWS_SECRET_ACCESS_KEY;
}

async function runPush() {
  const isIamAuth = env.USE_AWS_IAM_AUTH === 'true';
  const sslCertPath = env.DB_SSL_CERT_PATH || './global-bundle.pem';
  
  const poolConfig = {
    host: env.DB_HOST,
    port: parseInt(env.DB_PORT || '5432', 10),
    database: env.DB_NAME || 'postgres',
    user: env.DB_USER || 'postgres',
  };

  const fullCertPath = path.resolve(__dirname, '../', sslCertPath);
  if (fs.existsSync(fullCertPath)) {
    poolConfig.ssl = {
      rejectUnauthorized: true,
      ca: fs.readFileSync(fullCertPath, 'utf8'),
    };
    console.log('Loaded SSL Certificate from:', fullCertPath);
  } else {
    console.warn('SSL Certificate not found at:', fullCertPath, '. Using default SSL.');
    poolConfig.ssl = { rejectUnauthorized: false };
  }

  if (isIamAuth) {
    console.log('Generating dynamic AWS IAM Auth Token...');
    const signer = new Signer({
      region: env.DB_REGION || 'ap-southeast-1',
      hostname: poolConfig.host,
      port: poolConfig.port,
      username: poolConfig.user,
    });
    
    try {
      poolConfig.password = await signer.getAuthToken();
      console.log('Token generated successfully.');
    } catch (err) {
      console.error('Error generating IAM token:', err.message);
      process.exit(1);
    }
  } else {
    let password = env.DB_PASSWORD || '';
    if (!password) {
      console.log('DB_PASSWORD is empty in .env.local.');
      password = await askPassword();
    }
    poolConfig.password = password;
  }

  console.log('Connecting to database host:', poolConfig.host);
  const pool = new Pool(poolConfig);
  
  try {
    const client = await pool.connect();
    console.log('Connected successfully!');
    
    const schemaPath = path.resolve(__dirname, '../schema.sql');
    console.log('Reading schema.sql from:', schemaPath);
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    
    console.log('Executing schema.sql...');
    await client.query(schemaSql);
    console.log('Database tables and seed data created successfully!');
    
    client.release();
    await pool.end();
  } catch (err) {
    console.error('Database connection/execution failed:', err.message);
    await pool.end();
    process.exit(1);
  }
}

runPush();
