# 03 · Requirements
**Status:** Draft

## Functional requirements
| ID | Requirement | User / job | Priority | Source |
|----|-------------|------------|----------|--------|
| FR-01 | Lab staff can submit a parts request with part number, quantity and urgency | U1 | Must | Interviews |
| FR-02 | The system should be fast and easy to use | U1 | | |
| FR-03 | Service coordinator can approve or reject a request | U2 | Must | SOP |
| FR-04 | Lab staff can track request status | U1 | Must | Interviews |

## Data to capture
| Entity | Key fields | Owner | Retention |
|--------|------------|-------|-----------|
| Request | part number, quantity, urgency, requester name, requester mobile number, patient name and baby's hospital number for the sample that failed | Lab | Forever |

## Roles & permissions
| Role | Create | View | Edit | Approve | Delete |
|------|--------|------|------|---------|--------|
| Lab staff (U1) | Yes | All requests from all hospitals | Yes | No | Yes |
| Coordinator (U2) | No | All | Yes | Yes | Yes |
