variable "app_name" {
  description = "Name of the DevOps Calculator application"
  type        = string
  default     = "devops-calculator"
}

variable "replica_count" {
  description = "Number of application replicas"
  type        = number
  default     = 2
}

variable "docker_image" {
  description = "Docker Hub image for the application"
  type        = string
  default     = "ishan123888/devops-calculator:16"
}