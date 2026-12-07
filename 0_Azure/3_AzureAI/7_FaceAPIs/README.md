# Face APIs

[Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

The Azure Face service provides face detection and selected recognition and liveness capabilities. Access is limited to eligible Microsoft-managed customers and partners; see [Face detection guidance and access requirements](https://learn.microsoft.com/en-us/azure/ai-services/face/how-to/identity-detect-faces).

> **Important:** Microsoft retired emotion and gender inference and limited access to attributes such as age. Do not use the former emotion-analysis or demographic-personalization examples as implementations. See [Microsoft's responsible AI guidance](https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/computer-vision/limited-access-identity).

## Facial Recognition for Security Systems - Face APIs:

For eligible and approved scenarios, a solution can combine face verification with [liveness detection](https://learn.microsoft.com/en-us/azure/ai-services/face/concept-face-liveness-detection). The application must implement secure enrollment, authentication, session handling, and decisions around results; a face match is not a complete authentication system.

## Personalized User Experience - Face APIs:

Do not infer emotion or gender from faces for personalized displays. Consider user-selected preferences instead. Age and other limited attributes require specific approval and responsible use.

## People Counting - Face APIs:

Detected face counts in images are not necessarily counts of people: occlusion, framing, and detection errors can affect results. Evaluate whether face processing is necessary, and assess privacy, consent, applicable law, and less intrusive alternatives.

## Emotion Analysis for Market Research - Face APIs:

Emotion inference has been retired and is not supported by the Face service. Use alternative research methods that do not depend on this retired feature.

## Identity Verification - Face APIs:

Where approved, identity verification can use a reference image and liveness checks. Follow the [liveness tutorial](https://learn.microsoft.com/en-us/azure/ai-services/face/tutorials/liveness), and test accuracy, accessibility, spoof resistance, error handling, and a non-biometric fallback for the intended population and environment.

Treat images, biometric data, tokens, and results as sensitive. Limit collection and retention, restrict access, and review the service's data handling and applicable legal obligations. These scenarios are conceptual and have not been deployed or validated.
