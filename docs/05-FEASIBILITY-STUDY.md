# 5. Feasibility Study

A feasibility study checks whether the project can realistically be completed and whether it is worth building. The Bidirectional Sign Language Communication (BSLC) system was assessed on five dimensions.

## 5.1 Technical Feasibility

The proposed system uses available and well-documented technologies such as React, TypeScript, Flutter, Python, FastAPI, and PostgreSQL. MediaPipe and TensorFlow/Keras are proposed for camera-based sign recognition, while Google Cloud services are planned for speech and language processing. Three.js is proposed for displaying signs through a 3D animated avatar. These technologies provide the required tools to develop the system without specialized wearable hardware.

Sign recognition accuracy, multilingual translation, and real-time performance will need proper testing during development.

**Conclusion:** technically feasible.

## 5.2 Economic Feasibility

| Item | Cost during development |
|---|---|
| Development tools (VS Code, Git, GitHub) | Free or free plan available |
| Frontend and mobile technologies (React, TypeScript, Flutter) | Free and open source |
| Backend and database (Python, FastAPI, PostgreSQL) | Free and open source |
| AI/ML tools (MediaPipe, TensorFlow/Keras) | Free and open source |
| 3D Avatar development (Three.js) | Free and open source |
| Cloud hosting and database | Free or low-cost tiers may be available |
| Speech and translation APIs | Usage-based; charges may apply |
| Hardware (webcam and microphone) | Existing device can be used |

The development cost can be kept low by using open-source technologies and available free tools. Additional costs may arise from cloud hosting, third-party speech and translation APIs, and deployment requirements. These costs will depend on actual usage and the final implementation.

**Conclusion:** economically feasible for a capstone project with limited initial investment.

## 5.3 Operational Feasibility

- Signing users can capture Indian Sign Language gestures through a camera and receive text or speech output.
- Hearing users can enter text or speech and view the translated signs through a 3D animated avatar.
- The system supports two-way communication between signing and hearing users.
- English, Gujarati, and Hindi support helps users communicate in different languages.
- Translation history and pinned phrases make previous translations easier to access.
- Administrators can manage user accounts, signs, translation logs, and reports.

The interface is planned to be simple and user-friendly so that users can operate the system with minimal guidance.

**Conclusion:** operationally feasible; the system is designed to make communication easier and more accessible.

## 5.4 Schedule Feasibility

| Weeks | Phase | Main activities |
|---|---|---|
| 1 to 2 | Requirements and planning | Problem definition, project scope, feasibility study, requirement gathering, and team roles |
| 3 to 4 | Design | System architecture, database design, UML diagrams, and interface design |
| 5 to 9 | Core development | Authentication, user and admin modules, frontend screens, backend APIs, database operations, and basic communication features |
| 10 to 11 | Machine learning component | Sign dataset preparation, recognition model development and evaluation, and integration into the backend |
| 12 | Testing | Functional, integration, and manual testing; fixing defects |
| 13 | Deployment and documentation | Prepare application deployment and finalize project documentation |
| 14 | Buffer and submission | Reserve time for delays, final review, and project presentation |

The project will be developed in phases. The duration of each phase will be monitored according to the academic schedule and team progress.

**Conclusion:** the scope is expected to fit within the planned 14-week schedule, with one buffer week for delays.

## 5.5 Legal and Ethical Feasibility

- User information and translation history should be protected from unauthorized access.
- Camera and microphone permissions should be requested with the user's consent.
- Sign language datasets and training materials should be used according to their licences and permissions.
- Third-party speech and translation services must be used according to their terms and privacy policies.
- The system should clearly communicate that recognition is limited to supported signs and may not always be accurate.
- The application should be designed to support signing users and hearing users in an accessible and respectful manner.

**Conclusion:** legally and ethically feasible if privacy, user consent, data protection, and proper dataset permissions are followed.

## 5.6 Risks and Mitigation

| Risk | Likelihood | Mitigation |
|---|---|---|
| Sign recognition accuracy is low | Medium | Use suitable training data and test with different signers. |
| Poor lighting or camera visibility | Medium | Provide camera positioning guidance and test under different lighting conditions. |
| Real-time translation is delayed | Medium | Optimize the recognition model and improve system integration. |
| Limited sign vocabulary | Medium | Gradually expand the supported signs and sentences. |
| Integration between components takes longer | Medium | Test individual components and integrate them step by step. |
| Internet connection is unstable | Medium | Handle connection errors and inform users about internet requirements. |
| Third-party API costs increase | Low to Medium | Monitor API usage and evaluate suitable alternatives. |
| Team member unavailable | Medium | Maintain updated documentation and use small, regular GitHub commits so work can be continued by other members. |

## 5.7 Overall Conclusion

The project is technically, economically, operationally, and legally feasible, and is expected to be completed with proper planning and coordination. It uses available technologies to provide real-time, two-way communication between Indian Sign Language users and hearing users. Although challenges such as recognition accuracy, internet dependency, API costs, and system integration may arise, these can be addressed through proper planning and testing.

Since the project is currently in its initial planning phase, the proposed technologies and features will be evaluated during development.
