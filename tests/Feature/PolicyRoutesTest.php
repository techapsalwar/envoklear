<?php

namespace Tests\Feature;

use Tests\TestCase;

class PolicyRoutesTest extends TestCase
{
    /**
     * Test that the Terms & Conditions page returns a successful response.
     */
    public function test_terms_and_conditions_page_returns_successful_response(): void
    {
        $response = $this->get('/T&C');

        $response->assertStatus(200);
    }

    /**
     * Test that the Privacy Policy page returns a successful response.
     */
    public function test_privacy_policy_page_returns_successful_response(): void
    {
        $response = $this->get('/privacy_policy');

        $response->assertStatus(200);
    }

    /**
     * Test that the Refund Policy page returns a successful response.
     */
    public function test_refund_policy_page_returns_successful_response(): void
    {
        $response = $this->get('/refund_policy');

        $response->assertStatus(200);
    }

    /**
     * Test that the Return Policy page returns a successful response.
     */
    public function test_return_policy_page_returns_successful_response(): void
    {
        $response = $this->get('/return_policy');

        $response->assertStatus(200);
    }

    /**
     * Test that the Shipping Policy page returns a successful response.
     */
    public function test_shipping_policy_page_returns_successful_response(): void
    {
        $response = $this->get('/shipping_policy');

        $response->assertStatus(200);
    }
}
