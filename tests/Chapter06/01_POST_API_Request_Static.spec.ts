import { test, expect } from '@playwright/test'
import postAPIRequest from '../../test-data/api_requests/POST_API_REQUEST.json'

test.use({
 baseURL : process.env.base_API_URL
})

test('My first API playwright Typescript Test', async ({ request }) => {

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
    console.log('Properties  : ' + jsonPostAPIResponse.booking);
  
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
    expect(jsonPostAPIResponse.booking.lastname).toBe('Kimber');

    expect(jsonPostAPIResponse.booking.bookingdates.checkin).toBe('2026-10-12');
    expect(jsonPostAPIResponse.booking.bookingdates.checkout).toBe('2026-10-13');

})