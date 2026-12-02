//! Reports whether a `tauri::Url` uses the https scheme, via `valid_https`.
//! Re-parses the URL string with the `url` crate and returns false if parsing fails. Pure, no I/O.
use tauri::Url as tauriUrl;
use url::Url;

pub fn valid_https(url: &tauriUrl) -> bool {
    if let Ok(url) = Url::parse(&url.to_string()) {
        url.scheme() == "https"
    } else {
        false
    }
}
