#!/bin/bash
export NODE_ENV=production #

aws configure set default.region eu-west-1

sudo chmod +x /home/ec2-user/myapp/scripts/*.sh

# AWS Parameter Store
export OPENAI_MODEL=$(aws ssm get-parameter --name "/cc_api/$NODE_ENV/OPENAI_MODEL" --with-decryption --query "Parameter.Value" --output text)
export OPENAI_ORGANIZATION_ID=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/OPENAI_ORGANIZATION_ID --with-decryption --query 'Parameter.Value' --output text)
export OPENAI_API_KEY=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/OPENAI_API_KEY --with-decryption --query 'Parameter.Value' --output text)
export SMTP_USER=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/SMTP_USER --with-decryption --query 'Parameter.Value' --output text)
export SMTP_PASSWORD=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/SMTP_PASSWORD --with-decryption --query 'Parameter.Value' --output text)
export SMTP_PORT=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/SMTP_PORT --with-decryption --query 'Parameter.Value' --output text)
export SMTP_HOST=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/SMTP_HOST --with-decryption --query 'Parameter.Value' --output text)
export JWT_REFRESH_KEY=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/JWT_REFRESH_KEY --with-decryption --query 'Parameter.Value' --output text)
export JWT_ACCESS_KEY=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/JWT_ACCESS_KEY --with-decryption --query 'Parameter.Value' --output text)
export DB_PORT=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/DB_PORT --with-decryption --query 'Parameter.Value' --output text)
export DB_HOST=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/DB_HOST --with-decryption --query 'Parameter.Value' --output text)
export DB_USER=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/DB_USER --with-decryption --query 'Parameter.Value' --output text)
export DB_PASSWORD=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/DB_PASSWORD --with-decryption --query 'Parameter.Value' --output text)
export DB_NAME=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/DB_NAME --query 'Parameter.Value' --output text)
export HOSTNAME=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/HOSTNAME --query 'Parameter.Value' --output text)
export PORT=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/PORT --query 'Parameter.Value' --output text)
export CLIENT_URL=$(aws ssm get-parameter --name /cc_api/$NODE_ENV/CLIENT_URL --query 'Parameter.Value' --output text)
