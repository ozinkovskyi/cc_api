#!/usr/bin/bash
source /home/ec2-user/myapp/scripts/export_env_variables.sh
cd /home/ec2-user/myapp
/usr/local/bin/docker-compose up --build -d
