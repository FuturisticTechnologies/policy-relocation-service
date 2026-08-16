// ng build --base-href "/policy-app/" --prod
// ng build --configuration=preprod
export const environment = {
    production: true,    
    baseUrl: "http://corptesvl204.corp.aires.com:5005/policy/policy-api/",  
    apiBaseUrl: "http://corptesvl204.corp.aires.com:5005/policy/policy-api",
    companyApiBaseUrl:"http://corpqavl204.corp.aires.com:8005/company-api"
  };