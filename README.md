# DevOps Infrastructure Setup (AWS) – VPC + EKS (Private Cluster)

## Overview
This document describes the setup of a secure and scalable AWS infrastructure using:

* Custom VPC (public + private subnets)
* NAT Gateway for private subnet internet access
* EKS Cluster with worker nodes in private subnets
* Bastion/VPN EC2 in public subnet

---

# Step 1: VPC Setup

## VPC Configuration
* **Name:** devops-vpc
* **CIDR:** 10.0.0.0/16

---

## Subnets

### Public Subnets
* 10.0.1.0/24 (ap-southeast-1a)
* 10.0.2.0/24 (ap-southeast-1b)
* Auto-assign public IP: Enabled

### Private Subnets
* 10.0.3.0/24 (ap-southeast-1a)
* 10.0.4.0/24 (ap-southeast-1b)
* No public IP

---

## Internet Gateway
* Attached to VPC
* Used for public internet access

---

## NAT Gateway
* Created in public subnet
* Allows private subnet outbound internet access

---

## Route Tables

### Public Route Table
* 0.0.0.0/0 → Internet Gateway

### Private Route Table
* 0.0.0.0/0 → NAT Gateway

---

# Step 2: Security Groups
## VPN/Bastion EC2 Security Group

* SSH (22) → Your IP
* UDP (1194) → 0.0.0.0/0 (OpenVPN)

---

# 🖥️ Step 3: EC2 (Bastion + VPN Server)

* Launched in **Public Subnet**
* Instance type: c7i-flex.large
* IAM Role: AdministratorAccess

### Purpose:
* VPN Server (OpenVPN)
* Bastion Host
* EKS management (eksctl, kubectl)

---

# 🛠️ Step 4: Install Tools on EC2
```bash
sudo yum update -y
sudo yum install -y aws-cli

# Install kubectl
curl -o kubectl https://s3.us-west-2.amazonaws.com/amazon-eks/1.29.0/2024-01-04/bin/linux/amd64/kubectl
chmod +x kubectl
sudo mv kubectl /usr/local/bin/

# Install eksctl
curl --silent --location "https://github.com/eksctl-io/eksctl/releases/latest/download/eksctl_Linux_amd64.tar.gz" | tar xz
sudo mv eksctl /usr/local/bin/

# Verify
kubectl version --client
eksctl version
```

---

# Step 5: Subnet Tagging (Required for EKS)
## Public Subnets
```
kubernetes.io/role/elb = 1
```

## Private Subnets
```
kubernetes.io/role/internal-elb = 1
```

## All Subnets
```
kubernetes.io/cluster/devops-cluster = shared
```

---

# Step 6: EKS Cluster Creation

## Command Used

```bash
eksctl create cluster \
--name devops-cluster \
--region ap-southeast-1 \
--vpc-private-subnets=subnet-PRIVATE1,subnet-PRIVATE2 \
--vpc-public-subnets=subnet-PUBLIC1,subnet-PUBLIC2 \
--nodegroup-name devops-nodes \
--node-type t3.large \
--nodes 2 \
--managed \
--node-private-networking
```

---

## Key Configurations

* Worker nodes deployed in **private subnets**
* No public IP assigned to nodes
* NAT Gateway used for outbound connectivity
* Multi-AZ deployment for high availability

---

# Step 7: Verification

```bash
eksctl get cluster --region ap-southeast-1
kubectl get nodes -o wide
```

### Expected Output:
* Nodes in **Ready** state
* Only **private IPs** visible

---

# Architecture Summary

## Public Subnet
* NAT Gateway
* EC2 (VPN + Bastion)

## Private Subnet
* EKS Worker Nodes
* Kubernetes Pods

---

# Traffic Flow

## Public Access (Next Step)
```
User → ALB → EKS Pods (Private)
```

## Private Access (VPN)
```
User → VPN → Private Subnet → EKS
```

---

# Outcome

* Secure VPC with isolated private workloads
* EKS cluster with private node groups
* Controlled access via VPN
* Foundation ready for ALB, CI/CD, and multi-cloud integration

---
