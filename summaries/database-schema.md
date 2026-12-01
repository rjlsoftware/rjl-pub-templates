// .claude/summaries/database-schema.md
      Quick reference without full SQL dumps:

      Users:    id, email, password_hash, created_at
      Posts:    id, user_id (FK), title, content, published_at
      Comments: id, post_id (FK), user_id (FK), content
