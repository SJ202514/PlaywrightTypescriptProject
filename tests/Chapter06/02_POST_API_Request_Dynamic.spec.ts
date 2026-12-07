import { test, expect } from '@playwright/test';
import postAPIRequest from '../../test-data/api_requests/POST_API_REQUEST.json';
import {formatAPIRequest} from '../../src/utils/APIHelper';

import path from 'path';
import fs from 'fs';
import {faker} from '@faker-js/faker';

test.use({
 baseURL : process.env.base_API_URL
})

test('Create post api request using dynamic body request', async ({ request }) => {

    const filepath = path.join(__dirname,'../../test-data/api_requests/Dynamic_POST_API_Request.json');
    const jsonTemplate = fs.readFileSync(filepath , 'utf-8');

    const values = ['Daniel','Playwright',2000,'dinner'];

    const postAPIRequest = await formatAPIRequest(jsonTemplate , values);

    // Create POST API Request
    const postAPIResponse = await request.post('/booking', {data: JSON.parse(postAPIRequest)});

    // Print JSON API response
    const jsonPostAPIResponse = await postAPIResponse.json();
    console.log('Post API Response '+ JSON.stringify(jsonPostAPIResponse,null,2));
    console.log('Status : ' + postAPIResponse.status());
    console.log('Status text : ' + postAPIResponse.statusText());
    
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');
    console.log(postAPIResponse.headers()['content-type']);
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');
     // Validate propert/key names
    console.log('Prpperties  : ' + jsonPostAPIResponse.booking);
  
    expect(jsonPostAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPostAPIResponse.booking).toHaveProperty('totalprice');
    expect(jsonPostAPIResponse.booking.bookingdates).toHaveProperty('checkin');
    expect(jsonPostAPIResponse.booking.bookingdates).toHaveProperty('checkout');

    // Validate API response body
    console.log("Validate API response body");
    console.log('Booking Id : ' + jsonPostAPIResponse.bookingid);
    console.log('firstname : ' + jsonPostAPIResponse.booking.firstname);
    console.log('lastname : ' + jsonPostAPIResponse.booking.lastname);
    console.log('checkin : ' + jsonPostAPIResponse.booking.bookingdates.checkin);
    console.log('checkout : ' + jsonPostAPIResponse.booking.bookingdates.checkout);
    console.log('additionalneeds : ' + jsonPostAPIResponse.booking.additionalneeds);
    
    expect(jsonPostAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPostAPIResponse.booking.firstname).toBe('Daniel');
    expect(jsonPostAPIResponse.booking.lastname).toBe('Playwright');

    expect(jsonPostAPIResponse.booking.bookingdates.checkin).toBe('2026-10-12');
    expect(jsonPostAPIResponse.booking.bookingdates.checkout).toBe('2026-10-13');

})

test('Create post api request using dynamic body request 2', async ({ request }) => {

    const filepath = path.join(__dirname,'../../test-data/api_requests/Dynamic_POST_API_Request.json');
    const jsonTemplate = fs.readFileSync(filepath , 'utf-8');

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalProce = faker.number.int({min:1000,max:7000});


    const values = [firstName,lastName,totalProce];

    const postAPIRequest = await formatAPIRequest(jsonTemplate , values);

    // Create POST API Request
    const postAPIResponse = await request.post('/booking', {data: JSON.parse(postAPIRequest)});

    // Print JSON API response
    const jsonPostAPIResponse = await postAPIResponse.json();
    console.log('Post API Response '+ JSON.stringify(jsonPostAPIResponse,null,2));
    console.log('Status : ' + postAPIResponse.status());
    console.log('Status text : ' + postAPIResponse.statusText());
    
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');
    console.log(postAPIResponse.headers()['content-type']);
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');
     // Validate propert/key names
    console.log('Prpperties  : ' + jsonPostAPIResponse.booking);
  
    expect(jsonPostAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPostAPIResponse.booking).toHaveProperty('totalprice');
    expect(jsonPostAPIResponse.booking.bookingdates).toHaveProperty('checkin');
    expect(jsonPostAPIResponse.booking.bookingdates).toHaveProperty('checkout');

    // Validate API response body
    console.log("Validate API response body");
    console.log('Booking Id : ' + jsonPostAPIResponse.bookingid);
    console.log('firstname : ' + jsonPostAPIResponse.booking.firstname);
    console.log('lastname : ' + jsonPostAPIResponse.booking.lastname);
     console.log('totalprice : ' + jsonPostAPIResponse.booking.totalprice);
    console.log('checkin : ' + jsonPostAPIResponse.booking.bookingdates.checkin);
    console.log('checkout : ' + jsonPostAPIResponse.booking.bookingdates.checkout);
    console.log('additionalneeds : ' + jsonPostAPIResponse.booking.additionalneeds);
    
    expect(jsonPostAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPostAPIResponse.booking.firstname).toBe(firstName);
    expect(jsonPostAPIResponse.booking.lastname).toBe(lastName);
    expect(jsonPostAPIResponse.booking.totalprice).toBe(totalProce);

    expect(jsonPostAPIResponse.booking.bookingdates.checkin).toBe('2026-10-12');
    expect(jsonPostAPIResponse.booking.bookingdates.checkout).toBe('2026-10-13');

})