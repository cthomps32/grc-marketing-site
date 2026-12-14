# Access Control Policy

**Status:** Draft, 2026-12-14. Refine before launch (C-0192). **Owner:** Connor Thompson. **Reviewed:** yearly.

## 1. Purpose

This policy sets how we grant, use, review, and remove access to our systems and to customer data, following the principle of least privilege.

## 2. Principles

- **Least privilege:** people get only the access their job needs, for as long as they need it.
- **Separation of duties:** nobody approves their own access, and nobody reviews their own access.
- **Unique accounts:** every person has their own named account. Shared accounts are not allowed, except break-glass accounts kept as in section 6.

## 3. Sign-In

- Multi-factor authentication on every company system that supports it, including AWS, Microsoft 365, GitHub, and the domain registrar.
- Passwords are stored in a company password manager and are never reused.
- Inside the application, customers manage their own users and roles. Customer sign-in follows the application's ASVS 5.0 Level 2 design.

## 4. Granting and Removing Access

| Event | What happens | Approver |
|---|---|---|
| New person or new need | Access requested in writing, with the reason | Security owner (business owner for the security owner's own access) |
| Change of role | Access no longer needed is removed the same day | Security owner |
| Person leaves | All access removed within one business day, and company devices returned or wiped | Security owner |

## 5. Customer Data Access (Support Grants)

Our team can't open a customer's data by default. A customer can grant access for a specific support request, for a set time. Every grant and every action taken under it is logged, and the customer can see the log. Access ends when the grant expires or the customer revokes it.

Only Connor Thompson or Daniel Holthus may work in a customer's ruleset, and only under an active grant.

## 6. Privileged Access

- AWS root and break-glass credentials are kept in the password manager, protected by hardware MFA, and used only in an emergency. Every use is logged and reviewed.
- Day-to-day administration uses named roles with only the permissions needed.
- Production database access is limited to the security owner and the hosting advisor, and is logged.

## 7. Access Reviews

Every quarter, the security owner reviews who has access to AWS, Microsoft 365, GitHub, and other company systems, and the business owner reviews the security owner's access. Access that is no longer needed is removed, and the review is kept as evidence.

## 8. Logging

Sign-ins, failed sign-ins, permission changes, and support grants are logged and kept for [TBD, 12 months suggested].
