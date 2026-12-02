//! Non-HTML URL check: `check_url_pdf` prints the URL and returns fixed dummy data, with no network access.
//! Input: `&Url`; output: `Result<Vec<String>, String>`, always `Ok` with `www.mascanho.com` listed twice.
use url::Url;

pub fn check_url_pdf(url: &Url) -> Result<Vec<String>, String> {
    println!("Not a HTML PAGE. Something Else: {}", url);

    let dummy_data = vec![
        "www.mascanho.com".to_string(),
        "www.mascanho.com".to_string(),
    ];

    Ok(dummy_data)
}
