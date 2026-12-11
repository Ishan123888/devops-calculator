
terraform {
  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.35"
    }
  }
}

provider "kubernetes" {
  config_path = "~/.kube/config"
}

resource "kubernetes_deployment_v1" "calculator" {
  metadata {
    name = var.app_name
  }

  spec {
    replicas = var.replica_count

    selector {
      match_labels = {
        app = var.app_name
      }
    }

    template {
      metadata {
        labels = {
          app = var.app_name
        }
      }

      spec {
        automount_service_account_token = false
        enable_service_links            = false

        container {
          name  = var.app_name
          image = var.docker_image

          port {
            container_port = 3000
          }

          readiness_probe {
            http_get {
              path = "/health"
              port = 3000
            }

            initial_delay_seconds = 5
            period_seconds        = 10
          }

          liveness_probe {
            http_get {
              path = "/health"
              port = 3000
            }

            initial_delay_seconds = 15
            period_seconds        = 20
          }
        }
      }
    }
  }
}
resource "kubernetes_service_v1" "calculator_service" {
  metadata {
    name = "devops-calculator-service"
  }

  spec {
    type = "NodePort"

    selector = {
      app = var.app_name
    }

    port {
      port        = 3000
      target_port = 3000
      node_port   = 30080
    }
  }
}