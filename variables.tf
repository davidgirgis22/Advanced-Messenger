variable "region" { type = string }
variable "media_bucket_name" { type = string }
variable "subnet_ids" { type = list(string) }
variable "db_instance_class" { type = string  default = "db.t3.micro" }
variable "db_username" { type = string }
variable "db_password" { type = string }
variable "vpc_id" { type = string }
variable "eks_cluster_name" { type = string  default = "messenger-eks" }
variable "redis_node_type" { type = string  default = "cache.t4g.small" }