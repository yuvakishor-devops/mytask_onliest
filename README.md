# VPC Setup

## Objective
To create a secure network with public and private subnets for application deployment.

---

## Configuration
### VPC
* Name: devops-vpc
* CIDR: 10.0.0.0/16

### Subnets
* Public:
  * 10.0.1.0/24 (ap-southeast-1a)
  * 10.0.2.0/24 (ap-southeast-1b)
  * Public IP enabled
    
* Private:
  * 10.0.3.0/24 (ap-southeast-1a)
  * 10.0.4.0/24 (ap-southeast-1b)
  * No public IP

### Internet Gateway
* Attached to VPC

### Route Tables
* Public:
  * 0.0.0.0/0 → IGW
* Private:
  * 0.0.0.0/0 → NAT Gateway

### NAT Gateway
* Created in public subnet
---

## Outcome
* Public subnets have internet access
* Private subnets are secure with outbound internet via NAT
* Network ready for EKS and VPN setup

---
---

# Tools Installation (Windows-Terminal)
* aws cli, kubectl, eksctl
  
### AWS CLI (Amazon Command Line Interface)
### Installation Method
* Downloaded official MSI installer from AWS
* Restarted PowerShell
### Verification
* aws --version
* aws configure (provide accesskey and secretkey)
* aws sts get-caller-identity
---

### EKS Setup (AWS)
Created an EKS cluster in private subnets.

---
## Prerequisites
* VPC with public & private subnets
* NAT Gateway configured
* IAM user with access keys
---
## Install kubectl
curl.exe -LO https://dl.k8s.io/release/v1.29.0/bin/windows/amd64/kubectl.exe
move kubectl.exe C:\Windows\System32
kubectl version --client

---
## Install eksctl
curl.exe -LO https://github.com/eksctl-io/eksctl/releases/latest/download/eksctl_Windows_amd64.zip
Expand-Archive eksctl_Windows_amd64.zip
move eksctl.exe C:\Windows\System32
eksctl version

---

## Create Cluster
eksctl create cluster 
--name devops-cluster 
--region ap-southeast-1 
--vpc-private-subnets <subnet-ids> 
--nodegroup-name devops-nodes 
--node-type t3.medium 
--nodes 1 
--managed

---

## Verify
eksctl get cluster
kubectl get nodes

---

## Outcome

* EKS cluster created successfully
* Nodes running in private subnets

---
---






