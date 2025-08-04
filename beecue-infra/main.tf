resource "aws_instance" "beecue_backend" {
  ami           = var.ami
  instance_type = var.instance_type
  key_name      = "beecue-key"   # You’ll create this key in AWS manually
  security_groups = [aws_security_group.beecue_sg.name]

  tags = {
    Name = "BeeCue Backend"
  }

provisioner "remote-exec" {
  inline = [
    "sudo yum update -y",
    "sudo yum install docker -y",
    "sudo service docker start",
    "sudo docker run -d -p 8000:8000 vinay0902/beecue-backend",
    "sudo docker run -d -p 80:80 vinay0902/beecue-frontend"
  ]


    connection {
      type        = "ssh"
      user        = "ec2-user"
      private_key = file("beecue-key.pem")
      host        = self.public_ip
    }
  }
}

resource "aws_security_group" "beecue_sg" {
  name        = "beecue-sg"
  description = "Allow SSH and HTTP"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 8000
    to_port     = 8000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
