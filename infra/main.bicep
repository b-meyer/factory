targetScope = 'resourceGroup'

@description('Short workload identifier used in resource names and tags')
param workload string = 'factory'

@description('Deployment environment')
@allowed([
  'dev'
  'staging'
  'prod'
])
param environment string = 'prod'

@description('Name of the Static Web App resource (CAF: stapp-<workload>-<env>)')
param name string = 'stapp-${workload}-${environment}'

@description('Azure region for the Static Web App. SWA is region-restricted, so this is not derived from the resource group location.')
@allowed([
  'centralus'
  'eastus2'
  'eastasia'
  'westeurope'
  'westus2'
])
param location string = 'centralus'

@description('SWA pricing tier')
@allowed([
  'Free'
  'Standard'
])
param sku string = 'Free'

@description('Resource tags')
param tags object = {
  project: workload
  env: environment
  managedBy: 'bicep'
}

resource swa 'Microsoft.Web/staticSites@2023-12-01' = {
  name: name
  location: location
  tags: tags
  sku: {
    name: sku
    tier: sku
  }
  properties: {
    // Deployed from GitHub Actions via the deployment token, not Azure-generated workflow/OAuth integration.
    provider: 'None'
    // Let public/staticwebapp.config.json (shipped in the build) drive routing, caching, and headers.
    allowConfigFileUpdates: true
    stagingEnvironmentPolicy: 'Enabled'
    buildProperties: {
      skipGithubActionWorkflowGeneration: true
    }
  }
}

output id string = swa.id
output name string = swa.name
output defaultHostname string = swa.properties.defaultHostname
