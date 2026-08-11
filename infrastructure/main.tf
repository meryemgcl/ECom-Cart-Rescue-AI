provider "aws" {
  region = "us-east-1"
}

# AI Analyzer (Python) Lambda
resource "aws_lambda_function" "ai_analyzer" {
  function_name = "ai-analyzer-python"
  runtime       = "python3.11"
  handler       = "main.handler"
  role          = aws_iam_role.lambda_exec.arn
  # Code deployment is handled by CI/CD
}

# Log Ingestion (Go) ECS Fargate
resource "aws_ecs_cluster" "log_cluster" {
  name = "log-ingestion-cluster"
}

resource "aws_ecs_task_definition" "go_service" {
  family                   = "log-ingestion-go"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = 1024
  memory                   = 2048
  container_definitions = jsonencode([
    {
      name      = "log-ingestion-go"
      image     = "myrepo/log-ingestion-go:latest"
      essential = true
      portMappings = [
        {
          containerPort = 8080
          hostPort      = 8080
        }
      ]
    }
  ])
}

# Payment Gateway (Java Spring Boot) EC2 Auto Scaling
resource "aws_autoscaling_group" "payment_gateway" {
  name                 = "java-payment-gateway-asg"
  max_size             = 5
  min_size             = 2
  vpc_zone_identifier  = ["subnet-12345"]
  launch_configuration = aws_launch_configuration.java_ec2.name
}

# S3 Bucket for Rust WASM artifacts
resource "aws_s3_bucket" "frontend_assets" {
  bucket = "ecommerce-frontend-wasm-assets"
}

# Legacy Catalog (PHP) EC2 Instance
resource "aws_instance" "php_catalog" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  tags = {
    Name = "legacy-php-catalog"
  }
}

# Inventory Service (C# .NET Core) ECS Fargate
resource "aws_ecs_task_definition" "csharp_inventory" {
  family                   = "inventory-csharp"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = 2048
  memory                   = 4096
  container_definitions = jsonencode([
    {
      name      = "inventory-csharp"
      image     = "myrepo/inventory-csharp:latest"
      essential = true
      portMappings = [
        {
          containerPort = 5000
          hostPort      = 5000
        }
      ]
    }
  ])
}

