# Nuh Priyonggo: Data Science Portfolio

Live site: https://portfolio-nuhp.vercel.app/

Personal Data Science portfolio built with Next.js (App Router and TypeScript). It includes interactive 3D project previews with Three.js, animated pipeline walkthroughs, an in-browser CSV churn prediction demo, SVG evaluation charts, and English/Indonesian language switching.

## Projects

1. **Subscription Churn Prediction with Optuna** (Tabular ML: `Python`, `Scikit-learn`, `Random Forest`, `Optuna`, `SMOTE`, `VIF`). Includes a live in-browser CSV predictor powered by the exported 439-tree Random Forest model.
2. **75-Species Butterfly Classifier with a Custom CNN** (Computer Vision: `TensorFlow`, `Keras`, `Custom CNN`, `Data Augmentation`, `L2`, `He Initialization`).
3. **CPU Sentiment Classifier with LoRA and ONNX INT8 Quantization** (Edge NLP: `PyTorch`, `Transformers`, `PEFT LoRA`, `DistilBERT`, `ONNX Runtime`).
4. **RAG Documentation Assistant Evaluated with RAGAS** (Generative AI: `LangChain`, `RAGAS`, `Sentence-Transformers`, `InMemoryVectorStore`).

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```
