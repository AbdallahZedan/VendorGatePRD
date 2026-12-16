const crypto = require('crypto');
const i18n = require('../middleware/i18n'); // update language
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
var convert = require('xml-js');

const Vendor = require('../model/vendor');
const Config = require('../model/config');
// const { config } = require('process');
const axiosCatch = require('../middleware/axios-catch');
const { validationResult } = require('express-validator');

//-----------------------------------------------postLogin
exports.postLogin = (req, res, next) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const error = new Error(i18n.t('validation failed.', req)); // update language
        error.statusCode = 422;
        error.data = i18n.validationErrors(errors.array(), req); // update language
        throw error;
    }

    let vendor;
    const taxRegNo = req.body.TaxRegNo;
    const password = req.body.Password;

    const otp = crypto.randomInt(1000, 9999).toString(); // 4-digit OTP
    const acceptLanguage = req.headers['accept-language'] || 'ar'; // update language

    Vendor.getPassword(taxRegNo, acceptLanguage) // update language
        .then(response => {
            // console.log(JSON.stringify(response.data));
            // res.json(response.data);
            vendor = response.data.d.Vendor;
            return bcrypt.compare(password, response.data.d.Password);
        }).then(isEqual => {

            if (!isEqual) {
                const error = new Error(i18n.t('wrong Password', req)); // update language
                error.statusCode = 401; // not authinticated
                throw error;
            }

            return Vendor.postPswOtp({ TaxRegNo: taxRegNo, Otp: otp }, acceptLanguage); // update language
        }).then(otpresponse => {
            let RequestExp = '';
            let telephoneNo = '';

            const rawData = otpresponse.data;

            // --- SYSTEM CHECK: IS IT JSON OR XML? ---
            if (typeof rawData === 'object' || (typeof rawData === 'string' && !rawData.trim().startsWith('<?xml') && !rawData.trim().startsWith('<'))) {
                // Handle JSON Response (Direct object mapping)
                const jsonPayload = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
                const properties = jsonPayload?.d || jsonPayload;

                RequestExp = properties?.RequestExp || '';
                telephoneNo = properties?.TelephoneNo || '';
            } else {
                // Fallback: Handle original XML Response parsing safely
                try {
                    let data = JSON.parse(convert.xml2json(rawData, { compact: true, spaces: 4 }));
                    if (data?.entry?.content?.['m:properties']?.['d:RequestExp']?._text) {
                        RequestExp = data.entry.content['m:properties']['d:RequestExp']._text;
                    }
                    if (data?.entry?.content?.['m:properties']?.['d:TelephoneNo']?._text) {
                        telephoneNo = data.entry.content['m:properties']['d:TelephoneNo']._text;
                    }
                } catch (xmlParseError) {
                    console.error("XML Fallback failed, attempting parsing error containment.", xmlParseError);
                }
            }

            res.status(otpresponse.status).json({
                message: 'Vendor OTP Sent',
                RequestExp: RequestExp,
                TelephoneNo: telephoneNo
            });
        })

        .catch(err => {
            axiosCatch(err, 'Error login');
            next(err);
        });
}

//-----------------------------------------------postSubmitOtp
exports.postSubmitOtp = (req, res, next) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const error = new Error(i18n.t('validation failed.', req)); // update language
        error.statusCode = 422;
        error.data = i18n.validationErrors(errors.array(), req); // update language
        throw error;
    }

    // let vendor;
    const taxRegNo = req.body.TaxRegNo;
    const otp = req.body.Otp;
    const acceptLanguage = req.headers['accept-language'] || 'ar'; // update language

    Vendor.getPswOtp(taxRegNo, acceptLanguage) // update language
        .then(response => {

            if (response.data.d.Otp !== otp) {
                const error = new Error(i18n.t('wrong OTP', req)); // update language
                error.statusCode = 401; // not authinticated
                throw error;
            }

            const token = jwt.sign(
                {
                    TaxRegNo: taxRegNo,
                    Vendor: response.data.d.Vendor
                }, Config.jwtSecret, { expiresIn: '1h' });

            res.status(200).json({ token: token });

        }).catch(err => {
            axiosCatch(err, 'Error Submit OTP');
            next(err);
        });
}
//-----------------------------------------------postPswResetReq
exports.postPswResetReq = (req, res, next) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const error = new Error(i18n.t('validation failed.', req)); // update language
        error.statusCode = 422;
        error.data = i18n.validationErrors(errors.array(), req); // update language
        throw error;
    }

    const acceptLanguage = req.headers['accept-language'] || 'ar'; // update language
    let vendorPswReq = {
        TaxRegNo: req.body.TaxRegNo
    };

    crypto.randomBytes(32, (randomBytesErr, buffer) => {
        if (randomBytesErr) {
            randomBytesErr.statusCode = 403;
            throw randomBytesErr;
        }
        vendorPswReq.Token = buffer.toString('hex');

        Vendor.postPswResetReq(vendorPswReq, acceptLanguage) // update language
            .then(response => {

                let RequestExp = '';
                let data = JSON.parse(convert.xml2json(response.data, { compact: true, spaces: 4 }));

                if (data.entry.content['m:properties']['d:RequestExp']._text) {
                    RequestExp = data.entry.content['m:properties']['d:RequestExp']._text;
                }

                res.status(response.status).json(
                    {
                        message: 'Vendor Password Reset Request Submitted',
                        RequestExp: RequestExp
                        // data: convert.xml2js(response.data, { compact: true, spaces: 4 })
                    }
                )

            })
            .catch(err => {
                axiosCatch(err, 'Error Vendor Password Reset Request');
                next(err);
            });
    });
}

//-----------------------------------------------postPswReset
exports.postPswReset = (req, res, next) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const error = new Error(i18n.t('validation failed.', req)); // update language
        error.statusCode = 422;
        error.data = i18n.validationErrors(errors.array(), req); // update language
        throw error;
    }


    const acceptLanguage = req.headers['accept-language'] || 'ar'; // update language
    let vendorPswReset = {
        Token: req.body.Token,
        TaxRegNo: 'XYZ',
        Password: req.body.Password
    };

    bcrypt.hash(vendorPswReset.Password, 12)
        .then(hashedPassword => {
            vendorPswReset.Password = hashedPassword;
            return Vendor.postPswReset(vendorPswReset, acceptLanguage); // update language
        })
        .then(response => {
            res.status(response.status).json(
                {
                    message: 'Vendor Password Reseted',
                    // data: JSON.parse(convert.xml2json(response.data, { compact: true, spaces: 4 }))
                }
            )

        })
        .catch(err => {
            axiosCatch(err, 'Error Vendor Password Reset');
            next(err);
        });
}