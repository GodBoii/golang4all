---
title: Contribute
---

# Contribute

GolangForAll runs on people showing up and doing something — a talk, a project, a post, an afternoon spent helping someone debug their first goroutine. Here's how to plug in.

## Give a talk or workshop

Have something worth sharing — a production lesson, a deep-dive into a Go feature, a project walkthrough? We're always looking for speakers for meetups, any experience level.

Write to **work.dshukla@gmail.com** with a rough topic and we'll find a slot.

## Write for the blog

If you'd rather write than speak, contribute a debugging note, Go tutorial,
project build log, or meetup recap:

1. [Open a blog post issue](https://github.com/DhawalShankar/golang4all/issues/new?template=blog-post.yml) with your idea or draft.
2. Paste a rough outline or Markdown draft; the [copy-paste starter](https://github.com/DhawalShankar/golang4all/blob/main/.github/BLOG_POST_TEMPLATE.md) is optional.
3. Maintainers will help with formatting, metadata, and images, then publish it through the blog admin console. Rough drafts are welcome. Canonical URLs are optional metadata maintainers can handle; the blog does not use canonical frontmatter.

No pull request or frontmatter is required. Posts are reviewed before they are
published. On the blog, second- and third-level headings appear under “On this
page.” Repeated headings get separate anchors, such as `#setup` and `#setup-1`.

## Build and open source

Working on a Go project, library, or tool? Share it in the WhatsApp group — feedback, contributors, or just visibility, whatever you're looking for.

For code or documentation contributions to **GoLab**, use the
[GoLab repository](https://github.com/DhawalShankar/golab) and read its
[contribution guide](https://github.com/DhawalShankar/golab/blob/main/CONTRIBUTING.md)
and [roadmap](https://github.com/DhawalShankar/golab/blob/main/ROADMAP.md).
GoLab is currently a snippet playground; challenge practice and contests are
future goals, not features available today.

## Host a meetup

Want to run a GolangForAll meetup in your own city? See the [Meetups](/docs/meetups) page.

## Just show up

Not everything here needs a contribution in the traditional sense. Coming to a meetup, asking a question in the group, helping someone else out — that's the community working the way it's meant to.

## A simple contribution loop

Contributions can start small. Share an idea, get feedback from the community,
and choose a format that helps others learn.

```mermaid
flowchart TD
    Idea[An idea, question, project, or lesson]
    Community[Discuss it with the community]
    Format{How would you like to share?}
    Blog[Write a blog post]
    Meetup[Give a talk or host a meetup]
    OpenSource[Build or contribute to a project]
    Feedback[Share it and get feedback]
    Next[Use what you learned for the next contribution]

    Idea --> Community --> Format
    Format --> Blog
    Format --> Meetup
    Format --> OpenSource
    Blog --> Feedback
    Meetup --> Feedback
    OpenSource --> Feedback
    Feedback --> Next
    Next --> Idea
```