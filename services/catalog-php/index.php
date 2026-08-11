<?xml version="1.0" encoding="UTF-8"?>
<?php
// Legacy Catalog and Cart Service (Simulating a PHP E-commerce core)

header("Content-Type: application/json");

$request_uri = $_SERVER['REQUEST_URI'];

if (strpos($request_uri, '/api/catalog/products') !== false) {
    echo json_encode([
        "status" => "success",
        "data" => [
            ["id" => 1, "name" => "Apple MacBook Pro M3", "price" => 72000],
            ["id" => 2, "name" => "Sony WH-1000XM5", "price" => 12500]
        ]
    ]);
    exit;
}

if (strpos($request_uri, '/api/cart/add') !== false) {
    // In a real system, this PHP service would handle the session and cart logic.
    // When the user proceeds to checkout, it hands over to the Java Payment Gateway.
    echo json_encode([
        "status" => "success",
        "message" => "Item added to legacy cart session successfully."
    ]);
    exit;
}

http_response_code(404);
echo json_encode(["error" => "Endpoint not found in Legacy PHP Service"]);
