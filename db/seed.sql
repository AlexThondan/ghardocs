INSERT INTO users (id, family_name, name, email, password_hash) VALUES
('11111111-1111-1111-1111-111111111111', 'Sharma Family', 'Aman Sharma', 'aman@example.com', '$2a$12$placeholder');


INSERT INTO family_members (id, user_id, name, relation, color) VALUES
('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Aman', 'Self', '#FF9933'),
('33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'Priya', 'Mother', '#138808');

INSERT INTO documents (id, user_id, family_member_id, title, category, doc_number, issue_date, expiry_date, issuing_authority, notes, file_name, file_path, mime_type, tags, starred) VALUES
('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'Aadhaar Card', 'Identity Documents', '1234 5678 9012', '2015-01-01', '2030-01-01', 'UIDAI', 'Primary identity proof.', 'aadhaar.pdf', '/uploads/aadhaar.pdf', 'application/pdf', '["identity","aadhaar"]', 1);