//! Hard-coded default taxonomy list: `downloads`, `events`, `blog`.
//! No inputs, no side effects; returns a fresh `Vec<String>` on each call.
pub fn set_taxonomies() -> Vec<String> {
    let taxonomies = vec!["downloads", "events", "blog"];

    taxonomies.iter().map(|t| t.to_string()).collect()
}
