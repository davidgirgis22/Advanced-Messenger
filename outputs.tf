output "db_endpoint" { value = aws_db_instance.postgres.address }
output "media_bucket" { value = aws_s3_bucket.media.bucket }
output "redis_endpoint" { value = aws_elasticache_cluster.redis.cache_nodes[0].address }
output "eks_cluster_name" { value = module.eks.cluster_name }