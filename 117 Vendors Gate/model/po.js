const axios = require('axios');
const config = require('./config');

//----------------------------------------------- class Po
module.exports = class Po {
    //----------------------------------------------- Get all POs Data
    static getpos(vendor, acceptLanguage = 'ar') { // update language
        // const xcrf = "X-Requested-With"
        return axios({
            method: "GET",
            url: config.cpiGet,
            auth: {
                username: config.cpiUser,
                password: config.cpiPassword
            },
            headers: {
                'accept-language': acceptLanguage, // update language
                url: config.poUrl,
                query: `sap-client=${config.sapClient}&$filter=VendorNum eq '${vendor}'&$format=json`
            }
        });
    }

    //----------------------------------------------- Get PO Data
    static getpo(poData, acceptLanguage = 'ar') { // update language
        // const xcrf = "X-Requested-With"
        return axios({
            method: "GET",
            url: config.cpiGet,
            auth: {
                username: config.cpiUser,
                password: config.cpiPassword
            },
            headers: {
                'accept-language': acceptLanguage, // update language
                url: config.poUrl + `('${poData.Ebeln}')`,
                query: `sap-client=${config.sapClient}&$format=json&$expand=PoLines,PoLines/PoSrv,PoInv,PoGr`
            }
        });
    }

    //----------------------------------------------- Get PO Lines
    static getPoLines(poLinesData, acceptLanguage = 'ar') { // update language
        // const xcrf = "X-Requested-With"
        return axios({
            method: "GET",
            url: config.cpiGet,
            auth: {
                username: config.cpiUser,
                password: config.cpiPassword
            },
            headers: {
                'accept-language': acceptLanguage, // update language
                url: config.poLineUrl,
                query: `sap-client=${config.sapClient}&$format=json&$filter=Ebeln eq '${poLinesData.Ebeln}'`
            }
        });
    }
    //----------------------------------------------- Get PO Service
    static getPoSrv(poSrvData, acceptLanguage = 'ar') { // update language
        // const xcrf = "X-Requested-With"
        return axios({
            method: "GET",
            url: config.cpiGet,
            auth: {
                username: config.cpiUser,
                password: config.cpiPassword
            },
            headers: {
                'accept-language': acceptLanguage, // update language
                url: config.poSrvUrl,
                query: `sap-client=${config.sapClient}&$format=json&$filter=Ebeln eq '${poSrvData.Ebeln}' and Ebelp eq '${poSrvData.Ebelp}'`
            }
        });
    }
    //----------------------------------------------- Get Invoice
    static getInvoice(invoiceData, acceptLanguage = 'ar') { // update language
        // const xcrf = "X-Requested-With"
        return axios({
            method: "GET",
            url: config.cpiGet,
            auth: {
                username: config.cpiUser,
                password: config.cpiPassword
            },
            headers: {
                'accept-language': acceptLanguage, // update language
                url: config.invoiceUrl,
                query: `sap-client=${config.sapClient}&$format=json&$filter=Ebeln eq '${invoiceData.Ebeln}'`
            }
        });
    }

    //----------------------------------------------- Post Invoice
    static postInvoice(invoiceData, acceptLanguage) { // update language
        return axios({
            method: "POST",
            url: config.cpiPost,
            data: {
                ...invoiceData
            },
            auth: {
                username: config.cpiUser,
                password: config.cpiPassword
            },
            headers: {
                'accept-language': acceptLanguage, // update language
                url: config.invoiceUrl,
                query: `sap-client=${config.sapClient}`
            }
        });
    }
    //-----------------------------------------------

    //----------------------------------------------- class Po
}