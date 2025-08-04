output "backend_ip" {
  value = aws_instance.beecue_backend.public_ip
}
