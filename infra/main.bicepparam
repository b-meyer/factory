using './main.bicep'

param workload = 'factory'
param environment = 'prod'
param location = 'centralus'
param sku = 'Free'
param tags = {
  project: 'factory'
  env: 'prod'
  managedBy: 'bicep'
}
