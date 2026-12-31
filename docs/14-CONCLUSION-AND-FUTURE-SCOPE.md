# 14. Conclusion and Future Scope

## 14.1 Summary

Bidirectional Sign Language Communication (BSLC) is a proposed real-time system to reduce the communication gap between sign language users and people who do not understand sign language. It is designed to convert signs into text or speech, and typed or spoken language into signs shown by a 3D avatar. The project is in its initial planning phase.

The market study found that existing Indian Sign Language tools each cover only part of the need. BSLC aims to combine live two-way conversation, structured NLP output, and camera-only input in one platform. A survey (70 responses), interviews with teachers and principals, and school visits informed the plan.

## 14.2 Planned Objectives

| **No.** | **Objective** | **Status** |
|---|---|---|
| 1. | Secure sign-up and login for signing users, hearing users, and admins | Planned |
| 2. | Recognize signs through the camera and convert them to text or speech | Planned |
| 3. | Convert text or speech into signs using a 3D avatar | Planned |
| 4. | Live two-way conversation | Planned |
| 5. | Support for multiple languages | Planned |
| 6. | History of translations with pinned phrases | Planned |
| 7. | Admin management of users, signs, translation logs, and reports | Planned |

## 14.3 Testing and Quality Assurance

### 14.3.1 Testing Approach

Testing will focus on the parts where errors affect users most: sign recognition, translation in both directions, and account access.

### 14.3.2 Backend Testing

| **Type** | **Coverage focus** |
|---|---|
| Unit tests | Input validation, password handling, history and pinning |
| Integration tests | Sign-up and login, live session start and end, saving transcripts, admin-only access |

**Example test scenarios:**

- Invalid login details are rejected and the user can try again.
- A user cannot view another user's history.
- A non-admin cannot manage users or signs.
- A live session cannot start without authentication.

### 14.3.3 Model Evaluation

Recognition quality will be measured separately from software tests, using accuracy and error analysis on data not used for training. Testing should include different signers, lighting conditions, and backgrounds. Response time will also be measured, as conversation is real-time.

### 14.3.4 Frontend Testing

Manual testing will cover the mobile app, user web app, and admin web app, including camera and microphone permissions and avatar playback. Feedback from sign language users and teachers will be collected.

### 14.3.5 Running Tests

Test commands will be added once the code and test tools are in place.

## 14.4 Limitations

These are the expected limitations of the first version.

- **Limited vocabulary:** only signs the system is trained on can be recognized.
- **Limited sign language coverage:** support for more sign languages, such as ASL, is left for later.
- **Internet dependency:** offline translation is not part of the first version.
- **Live input only:** recorded videos cannot be translated.
- **Camera conditions:** poor lighting, a blocked view, or a busy background may reduce accuracy.
- **Complete sentences:** recognizing long, continuous signing is difficult and may be less accurate.

## 14.5 Future Scope

- Support more sign languages.
- Recognize a larger number of signs and complete sentences.
- Add offline support for basic translation.
- Analyze recorded videos and translate the signs automatically.

## 14.6 Key Learnings

- Talking to schools and teachers helped the team understand the need, and their positive feedback encouraged the project.
- Studying similar tools showed where BSLC can add value.
- Sign language translation needs both directions to support a real conversation.
