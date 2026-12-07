import { test, expect } from '@playwright/test';
import postAPIRequest from '../../test-data/api_requests/POST_API_REQUEST.json';
import {formatAPIRequest , getPOSTAPIRequestBody} from '../../src/utils/APIHelper';

import {faker} from '@faker-js/faker';

test.use({
 baseURL : process.env.base_API_URL
})

test('Create post api and get API request using dynamic body request 2', async ({ request }) => {

   
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalProce = faker.number.int({min:1000,max:7000});

   const postAPIRequest = await getPOSTAPIRequestBody(firstName,lastName,totalProce,
                        true,"breakfat","2026-10-10","2026-10-12")


    // Create POST API Request
    const postAPIResponse = await request.post('/booking', {data: postAPIRequest});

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

    expect(jsonPostAPIResponse.booking.bookingdates.checkin).toBe('2026-10-10');
    expect(jsonPostAPIResponse.booking.bookingdates.checkout).toBe('2026-10-12');

    //GET API Request
    console.log("----------GET API REQUEST------")

    const bookingID = jsonPostAPIResponse.bookingid;
    console.log('Booking Id : ' + jsonPostAPIResponse.bookingid);
    const getAPIResponse = await request.get(`/booking/${bookingID}`);

    //validate ststus code
    expect(getAPIResponse.status()).toBe(200);
    expect(getAPIResponse.statusText()).toBe('OK');

    const jsonGETAPIResponse =  await getAPIResponse.json();
    console.log("GET API "+JSON.stringify(jsonGETAPIResponse,null,2));

    console.log("Validate API response body");
   
    console.log('firstname : ' + jsonGETAPIResponse.firstname);
    console.log('lastname : ' + jsonGETAPIResponse.lastname);
    console.log('totalprice : ' + jsonGETAPIResponse.totalprice);
    console.log('checkin : ' + jsonGETAPIResponse.bookingdates.checkin);
    console.log('checkout : ' + jsonGETAPIResponse.bookingdates.checkout);
    console.log('additionalneeds : ' + jsonGETAPIResponse.additionalneeds);

    
    expect(jsonGETAPIResponse.firstname).toBe(firstName);
    expect(jsonGETAPIResponse.lastname).toBe(lastName);
    expect(jsonGETAPIResponse.totalprice).toBe(totalProce);

    expect(jsonGETAPIResponse.bookingdates.checkin).toBe('2026-10-10');
    expect(jsonGETAPIResponse.bookingdates.checkout).toBe('2026-10-12');
})