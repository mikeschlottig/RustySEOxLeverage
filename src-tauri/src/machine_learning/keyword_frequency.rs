//! Counts how many times each keyword appears in a list, returning a `HashMap<String, usize>`.
//! Input: `Vec<&str>`; case-sensitive exact match; pure.
use std::collections::HashMap;

pub fn keyword_frequency(keywords: Vec<&str>) -> HashMap<String, usize> {
    let mut frequency = HashMap::new();

    for keyword in keywords {
        *frequency.entry(keyword.to_string()).or_insert(0) += 1
    }
    frequency
}
