output "application_name" {
  description = "Name of the deployed application"
  value       = var.app_name
}

output "replica_count" {
  description = "Number of application replicas"
  value       = var.replica_count
}

output "docker_image" {
  description = "Docker image used by the application"
  value       = var.docker_image
}