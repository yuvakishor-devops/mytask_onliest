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

  * 10.0.1.0/24 (ap-south-1a)
  * 10.0.2.0/24 (ap-south-1b)
  * Public IP enabled

* Private:

  * 10.0.3.0/24 (ap-south-1a)
  * 10.0.4.0/24 (ap-south-1b)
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

### DNS

* Enabled DNS hostnames and resolution

---

## Outcome

* Public subnets have internet access
* Private subnets are secure with outbound internet via NAT
* Network ready for EKS and VPN setup

---

## Issues

* None

## Fixes

* N/A
