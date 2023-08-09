#!/bin/bash
sudo chmod +x /home/ec2-user/myapp/scripts/*.sh
sudo source /home/ec2-user/myapp/scripts/export_env_variables.sh
cd /home/ec2-user/myapp
docker-compose up --build -d
