//! Extracts the `content` of the first `<meta name="description" content="...">` by literal substring search.
//! Input: HTML string; output: `Option<String>`. No HTML parsing: attribute order, single quotes or extra spaces are missed.
pub fn extract_page_description(html: &str) -> Option<String> {
    html.find("<meta name=\"description\" content=\"")
        .map(|start| {
            let start = start + "<meta name=\"description\" content=\"".len();
            let end = html[start..].find('"');
            end.map(|end| html[start..start + end].to_string())
        })
        .flatten()
}
