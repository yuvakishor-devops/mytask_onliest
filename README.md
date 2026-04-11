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
# Tools Installation (Windows)

## AWS CLI Installation

### Tool

AWS CLI (Amazon Command Line Interface)

### Installation Method

* Downloaded official MSI installer from AWS

### Steps

1. Downloaded AWS CLI v2 installer
2. Installed using default settings
3. Restarted PowerShell

### Verification

* aws --version

### Outcome

* AWS CLI installed and used to configure credentials

---

## kubectl Installation

### Tool

kubectl (Kubernetes CLI)

### Installation Method

* Referred to official Kubernetes documentation
* Downloaded Windows binary

### Commands Used

* curl.exe -LO https://dl.k8s.io/release/v1.29.0/bin/windows/amd64/kubectl.exe
* kubectl.exe version --client
* move kubectl.exe C:\Windows\System32\

### Outcome

* kubectl installed and accessible globally

---

## eksctl Installation

### Tool

eksctl (EKS cluster management tool)

### Installation Method

* Referred to official eksctl GitHub releases
* Downloaded Windows binary

### Commands Used

* curl.exe -LO https://github.com/eksctl-io/eksctl/releases/latest/download/eksctl_Windows_amd64.zip
* Expand-Archive eksctl_Windows_amd64.zip
* move eksctl.exe C:\Windows\System32\

### Outcome

* eksctl installed and ready for cluster creation

---

## Resolution

* Switched to Windows-compatible binaries
* Ran PowerShell as Administrator to move files

---

## Final Outcome

* All required tools (AWS CLI, kubectl, eksctl) successfully installed
* Verified using version commands
* Environment ready for EKS cluster creation
