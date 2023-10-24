#!/usr/bin/bash

# Set environment to production
export NODE_ENV=production

# Initialize or overwrite the .env file
echo "" > /home/ec2-user/myapp/.env

# Fetch parameters from AWS Parameter Store and handle any errors
fetch_param() {
    local param_name=$1
    local env_var_name=$2
    local decrypted=$3

    local cmd="aws ssm get-parameter --name \"$param_name\""
    [ "$decrypted" == "true" ] && cmd="$cmd --with-decryption"
    cmd="$cmd --query \"Parameter.Value\" --output text"

    value=$(eval $cmd)

    if [ $? -ne 0 ]; then
        echo "Error fetching $param_name from AWS Parameter Store"
        exit 1
    fi

    # Export the environment variable
    export $env_var_name="$value"

    # Append the environment variable to the .env file
    echo "$env_var_name=$value" >> /home/ec2-user/myapp/.env
}

# Fetching environment specific parameters from AWS Parameter Store
fetch_param "/cc_api/$NODE_ENV/OPENAI_MODEL" "OPENAI_MODEL" "true"
fetch_param "/cc_api/$NODE_ENV/OPENAI_ORGANIZATION_ID" "OPENAI_ORGANIZATION_ID" "true"
fetch_param "/cc_api/$NODE_ENV/OPENAI_API_KEY" "OPENAI_API_KEY" "true"
fetch_param "/cc_api/$NODE_ENV/SMTP_USER" "SMTP_USER" "true"
fetch_param "/cc_api/$NODE_ENV/SMTP_PASSWORD" "SMTP_PASSWORD" "true"
fetch_param "/cc_api/$NODE_ENV/SMTP_PORT" "SMTP_PORT" "true"
fetch_param "/cc_api/$NODE_ENV/SMTP_HOST" "SMTP_HOST" "true"
fetch_param "/cc_api/$NODE_ENV/JWT_REFRESH_KEY" "JWT_REFRESH_KEY" "true"
fetch_param "/cc_api/$NODE_ENV/JWT_ACCESS_KEY" "JWT_ACCESS_KEY" "true"
fetch_param "/cc_api/$NODE_ENV/JWT_RESET_PASSWORD_KEY" "JWT_RESET_PASSWORD_KEY" "true"
fetch_param "/cc_api/$NODE_ENV/DB_PORT" "DB_PORT" "true"
fetch_param "/cc_api/$NODE_ENV/DB_HOST" "DB_HOST" "true"
fetch_param "/cc_api/$NODE_ENV/DB_USER" "DB_USER" "true"
fetch_param "/cc_api/$NODE_ENV/DB_PASSWORD" "DB_PASSWORD" "true"
fetch_param "/cc_api/$NODE_ENV/DB_NAME" "DB_NAME" "true"
fetch_param "/cc_api/$NODE_ENV/HOSTNAME" "HOSTNAME" "false"
fetch_param "/cc_api/$NODE_ENV/PORT" "PORT" "false"
fetch_param "/cc_api/$NODE_ENV/CLIENT_URL" "CLIENT_URL" "false"
