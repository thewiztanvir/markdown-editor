import React from 'react'
import { Link, Image, Code, BoldIcon, ItalicIcon } from './icons'

export default function Toolbar({ insertMarkdown, wrapSelection }) {
  return (
    <div className="toolbar" role="toolbar" aria-label="Markdown toolbar">
      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={() => insertMarkdown('# ')} title="Heading 1">H1</button>
        <button className="toolbar-btn" onClick={() => insertMarkdown('## ')} title="Heading 2">H2</button>
        <button className="toolbar-btn" onClick={() => insertMarkdown('### ')} title="Heading 3">H3</button>
      </div>

      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={() => wrapSelection('**', '**')} title="Bold"><BoldIcon /></button>
        <button className="toolbar-btn" onClick={() => wrapSelection('*', '*')} title="Italic"><ItalicIcon /></button>
        <button className="toolbar-btn" onClick={() => wrapSelection('`', '`')} title="Code">`</button>
        <button className="toolbar-btn" onClick={() => wrapSelection('~~', '~~')} title="Strikethrough">~~</button>
      </div>

      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={() => insertMarkdown('- ')} title="List">• List</button>
        <button className="toolbar-btn" onClick={() => insertMarkdown('1. ')} title="Numbered List">1. List</button>
        <button className="toolbar-btn" onClick={() => insertMarkdown('> ')} title="Quote">> Quote</button>
      </div>

      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={() => insertMarkdown('[](url)')} title="Link"><Link /> <span className="toolbar-label">Link</span></button>
        <button className="toolbar-btn" onClick={() => insertMarkdown('![](url)')} title="Image"><Image /> <span className="toolbar-label">Image</span></button>
        <button className="toolbar-btn" onClick={() => insertMarkdown('```\n\n```')} title="Code Block"><Code /> <span className="toolbar-label">Code</span></button>
      </div>
    </div>
  )
}
