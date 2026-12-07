# Computer Vision

> **Upcoming retirement:** The Azure Vision Image Analysis API retires on September 25, 2028. This notice applies to Image Analysis, not every vision capability; review Microsoft's [migration guidance](https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/migration-options) for alternatives appropriate to your workload.
 
Costa Rica

[![GitHub](https://img.shields.io/badge/--181717?logo=github&logoColor=ffffff)](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------

Here are some of the key features of the Azure AI Vision service:
- Optical Character Recognition (OCR): The OCR service extracted text from images. It used deep-learning-based models and worked with text on various surfaces and backgrounds.
- Image Analysis: The Image Analysis service extracted many visual features from images, such as objects, faces, adult content, and auto-generated text descriptions.
- Face: The Face service provided AI algorithms that detected, recognized, and analyzed human faces in images.
-  Video Analysis: Video Analysis included video-related features like Spatial Analysis and Video Retrieval.  

| Azure Computer Vision vs Azure Custom Vision |  Azure Computer Vision  |  Azure Custom Vision | 
| --- | --- | --- |
| Azure Computer Vision and Azure Custom Vision are both services that deal with image analysis, but they serve different purposes and offer different levels of customization. <br/>  <br/> In summary, while Azure Computer Vision provides a wide range of pre-trained models for various tasks, Azure Custom Vision offers more customization but requires your own data for training.| Azure Computer Vision is a pre-trained model that provides several general services: <br/> - **Image Classification**: The API gives a number of tags that classify the image along with a confidence score.<br/> - **Content Moderation**: The API can determine if the image meets certain criteria like being adult or racy content.<br/> - **OCR**: The API can read text within the images, including handwritten text.<br/> - **Facial Recognition**: This API can recognize the faces of celebrities or other well-known people within images.<br/> - **Landmark Recognition**: This API can recognize landmarks within images. | Azure Custom Vision is a service that allows you to build, deploy, and improve your own image classifiers. You can specify your own labels and train custom models to detect them. It primarily supports image classification and object detection. However, unlike Azure Computer Vision, you need to provide your own images for training. |

## Content <!-- TOC -->

- [Computer Vision](#computer-vision)
    - [Content](#content)
    - [Examples of Use Cases](#examples-of-use-cases)
        - [Retail - Computer Vision:](#retail---computer-vision)
        - [Healthcare - Computer Vision:](#healthcare---computer-vision)
        - [Manufacturing - Computer Vision:](#manufacturing---computer-vision)
        - [Agriculture - Computer Vision:](#agriculture---computer-vision)
        - [Transportation - Computer Vision:](#transportation---computer-vision)
        - [Education - Computer Vision:](#education---computer-vision)

<!-- /TOC -->

## Examples of Use Cases

> [!NOTE]
> Here are some use cases:

### Retail - Computer Vision:
[return to Content](#content)

- **Product Recommendations**: Analyze user's shopping behavior and recommend similar products.
- **Inventory Management**: Identify products on the shelf and track inventory in real time.

### Healthcare - Computer Vision:
[return to Content](#content)

- **Medical Imaging**: Assist radiologists by identifying patterns in X-rays, MRIs, CT scans, etc.
- **Patient Monitoring**: Monitor patient's health condition through visual data.

### Manufacturing - Computer Vision:
[return to Content](#content)

- **Quality Control**: Detect defects in products on the assembly line.
- **Safety Compliance**: Ensure workers are wearing appropriate safety gear.

### Agriculture - Computer Vision:
[return to Content](#content)

- **Crop Health Monitoring**: Identify unhealthy plants or areas needing attention based on drone or satellite imagery.
- **Yield Estimation**: Estimate crop yield based on visual data of the field.

### Transportation - Computer Vision:
[return to Content](#content)

- **Traffic Management**: Analyze traffic patterns and optimize traffic signal timings.
- **Vehicle Identification**: Identify vehicle types, license plates, etc. for toll collection or security purposes.

### Education - Computer Vision:
[return to Content](#content)

- **Virtual Learning**: Enhance virtual learning experiences with visual aids.
- **Accessibility**: Help visually impaired students by describing visual content.

<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->