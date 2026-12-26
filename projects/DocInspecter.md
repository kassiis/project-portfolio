# DocInspecter

[Source and setup](https://github.com/kassiis/docinspecter) · [Project index](../README.md)

Offline Windows utility that flags concealed PDF text and possible prompt injection with page numbers and excerpts.

## What the demo shows

The sample PDF displays one line. A second line uses PDF rendering mode 3, so a text extractor can read words that the page does not paint. DocInspecter shows the page number, the rendering mode and the excerpt. It marks the combination of hidden text and instruction-like wording as **High**.

## How it works

A Tkinter interface passes the PDF bytes to a separate Python process. The worker uses pypdf to inspect text operators and document entries. Windows Job Objects limit memory and child processes. The original file stays unchanged.

## Beta limitations

Use trusted samples only. The worker retains user permissions. Searchable OCR layers can trigger false positives, and image-only pages have no text for the scanner to inspect. A finding calls for human review.
