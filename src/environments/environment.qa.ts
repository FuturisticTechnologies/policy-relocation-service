// ng build --base-href "/policy-app-intg/" --prod
// ng build --configuration=qa
export const environment = {
    production: true,    
    baseUrl: "http://corpdevvl204.corp.aires.com:7005/policy/policy-api/",  // dev server
    apiBaseUrl: "http://corpqavl204.corp.aires.com:8005/policy-api",
    companyApiBaseUrl:"http://corpqavl204.corp.aires.com:8005/company-api"
  };