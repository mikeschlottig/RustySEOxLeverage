//! Reports whether an HTML page declares a `meta name="viewport"` tag, used as a mobile-friendliness signal.
//! `is_mobile(body)` returns true on presence only; it does not inspect the tag's content. Pure parsing.
use scraper::{Html, Selector};

pub fn is_mobile(body: &str) -> bool {
    let document = Html::parse_document(&body);

    let selector = Selector::parse("meta[name=\"viewport\"]").unwrap();

    document.select(&selector).next().is_some()
}
