// Configuration

provider "aws" {
    region = "us-east-1"
    
    default_tags {
        tags = {
            Project = "3tier-serverless-app"
            Owner = "Joanna"
        }
    }
}