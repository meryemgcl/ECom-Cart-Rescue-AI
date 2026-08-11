use wasm_bindgen::prelude::*;
use lz4_flex::compress_prepend_size;

#[wasm_bindgen]
pub fn compress_session_data(json_data: &str) -> Vec<u8> {
    // This function takes large DOM mutation logs (e.g. from rrweb)
    // and compresses them using LZ4 on the client side (via WebAssembly)
    // before sending them to the Go ingestion service.
    
    let compressed_data = compress_prepend_size(json_data.as_bytes());
    compressed_data
}

// In a real project, this would be compiled with `wasm-pack build --target web`
