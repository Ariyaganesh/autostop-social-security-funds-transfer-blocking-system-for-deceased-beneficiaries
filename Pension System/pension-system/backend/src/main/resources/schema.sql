
('family1',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'Lakshmi Devi','lakshmi@gmail.com','9876543210','FAMILY'),
('family2',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'Kamala Selvam','kamala@gmail.com','9876543211','FAMILY'),
('vao1',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'VAO Rajan','vao@tn.gov.in','9876543212','VAO'),
('tahsildar1',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'Tahsildar Senthil','tahsildar@tn.gov.in','9876543213',
 'TAHSILDAR'),
('welfare1',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'Welfare Officer Priya','welfare@tn.gov.in','9876543214',
 'SOCIAL_WELFARE'),
('treasury1',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'Treasury Kumar','treasury@tn.gov.in','9876543215','TREASURY'),
('bank1',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'Bank Officer Meena','bank@sbi.in','9876543216','BANK'),
('admin',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7y',
 'System Admin','admin@tn.gov.in','9876543217','ADMIN');

-- SEED APPLICATIONS
INSERT IGNORE INTO applications
(id, family_user_id, applicant_name, applicant_relation,
 applicant_phone, applicant_address, deceased_name,
 deceased_dod, deceased_age, bank_account, bank_name,
 ifsc_code, pension_amount, status, submitted_date)
VALUES
('APP-001', 1, 'Lakshmi Devi', 'Wife', '9876543210',
 '12 Gandhi Street, Chennai', 'Rajendran K',
 '2024-08-10', 68, 'SBI-XXXX-4521',
 'State Bank of India','SBIN0001234',
 5000.00,'PENDING_TAHSILDAR','2024-08-15'),
('APP-002', 2, 'Kamala Selvam', 'Wife', '9876543211',
 '5 Anna Nagar, Madurai', 'Selvam R',
 '2024-09-01', 72, 'IOB-XXXX-7823',
 'Indian Overseas Bank','IOBA0001234',
 5000.00,'PENDING_VAO','2024-09-05');

-- SEED HISTORY
INSERT IGNORE INTO application_history
(application_id, stage, action_by_user_id,
 action_by_name, note)
VALUES
('APP-001','SUBMITTED',1,
 'Lakshmi Devi','Application submitted'),
('APP-001','VAO_APPROVED',3,
 'VAO Rajan','Documents verified. Approved.'),
('APP-002','SUBMITTED',2,
 'Kamala Selvam','Application submitted');