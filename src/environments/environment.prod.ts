// ng build --base-href "/policy-app/" --prod
export const environment = {
  production: true,
  //baseUrl: 'http://corpdevvl204:7005/policy-api/'
  baseUrl: "http://corpdevvl204.corp.aires.com:7005/policy/policy-api/",  // dev server
  //baseUrl: "http://corptesvl204.corp.aires.com:5005/policy/policy-api/"    // test server  
  apiBaseUrl: "http://corpqavl204.corp.aires.com:8005/policy-api",
  companyApiBaseUrl:"http://corpqavl204.corp.aires.com:8005/company-api"
};
