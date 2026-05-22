import os
import re
import pickle
import numpy as np

from dotenv import load_dotenv

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences

load_dotenv()


class SMSPredictor:

    def __init__(self):

        self.model = None
        self.tokenizer = None
        self.label_encoder = None

        # IMPORTANT:
        # Must match training max_len
        self.max_length = 33

        self.load_model()

    # ======================================================
    # LOAD MODEL
    # ======================================================

    def load_model(self):

        try:

            # Paths
            model_path = os.getenv(
                'SMS_MODEL_PATH',
                'app/ai/models/sms_best_model.keras'
            )

            tokenizer_path = os.getenv(
                'TOKENIZER_PATH',
                'app/ai/models/sms_tokenizer.pkl'
            )

            label_encoder_path = (
                'app/ai/models/sms_label_encoder.pkl'
            )

            print("\n========== LOADING MODEL ==========")

            print(f"Current working directory: {os.getcwd()}")
            print(f"Model path: {model_path}")
            print(f"Tokenizer path: {tokenizer_path}")
            print(f"Label encoder path: {label_encoder_path}")

            # ======================================================
            # CHECK FILES
            # ======================================================

            if not os.path.exists(model_path):
                raise FileNotFoundError(
                    f"Model file not found: {model_path}"
                )

            if not os.path.exists(tokenizer_path):
                raise FileNotFoundError(
                    f"Tokenizer file not found: {tokenizer_path}"
                )

            if not os.path.exists(label_encoder_path):
                raise FileNotFoundError(
                    f"Label encoder file not found: {label_encoder_path}"
                )

            # ======================================================
            # LOAD MODEL
            # ======================================================

            self.model = load_model(model_path)

            print("✅ Model loaded successfully!")
            print(f"Model output shape: {self.model.output_shape}")

            # ======================================================
            # LOAD TOKENIZER
            # ======================================================

            with open(tokenizer_path, 'rb') as f:
                self.tokenizer = pickle.load(f)

            print("✅ Tokenizer loaded successfully!")

            # ======================================================
            # LOAD LABEL ENCODER
            # ======================================================

            with open(label_encoder_path, 'rb') as f:
                self.label_encoder = pickle.load(f)

            print("✅ Label encoder loaded successfully!")

            # DEBUG
            print("\n========== LABEL ENCODER DEBUG ==========")
            print("Type:", type(self.label_encoder))
            print("Content:", self.label_encoder)

            print("\n========== MODEL READY ==========\n")

        except Exception as e:

            print(f"\n❌ Error loading model: {str(e)}")

            import traceback
            traceback.print_exc()

            raise

    # ======================================================
    # TEXT CLEANING
    # ======================================================

    def clean_text(self, text):

        # lowercase
        text = text.lower()

        # replace URLs
        text = re.sub(
            r'http\S+|www\S+',
            ' URL ',
            text
        )

        # remove punctuation
        text = re.sub(
            r'[^\w\s]',
            '',
            text
        )

        # remove extra spaces
        text = re.sub(
            r'\s+',
            ' ',
            text
        ).strip()
        # ✅ Thêm — URL → token URL (giống lúc training)
        text = re.sub(
            r'(https?://\S+|www\.\S+|\S+\.(com|net|org|io|co|uk|info|biz)\S*)',
            ' URL ', text, flags=re.IGNORECASE
        )

        # ✅ Thêm — số điện thoại → token PHONE
        text = re.sub(r'(\+?\d[\d\s\-\(\)]{7,}\d)', ' PHONE ', text)

        # ✅ Thêm — tiền tệ → token AMOUNT
        text = re.sub(r'£\d+[\d,\.]*', ' AMOUNT ', text)
        text = re.sub(r'\$\d+[\d,\.]*', ' AMOUNT ', text)

        # remove punctuation
        text = re.sub(r'[^a-z0-9\s]', ' ', text)

        # remove extra spaces
        text = re.sub(r'\s+', ' ', text).strip()

        return text

    # ======================================================
    # PREPROCESS
    # ======================================================

    def preprocess_text(self, text):

        # clean text
        cleaned_text = self.clean_text(text)

        print(f"Cleaned text: {cleaned_text}")

        # tokenize
        sequences = self.tokenizer.texts_to_sequences(
            [cleaned_text]
        )

        print(f"Tokenized sequence: {sequences}")

        # pad sequence
        padded = pad_sequences(
            sequences,
            maxlen=self.max_length,
            padding='post'
        )

        return padded

    # ======================================================
    # PREDICT
    # ======================================================

    def predict(self, text):

        try:

            print("\n========== PREDICTION ==========")
            print(f"Input text: {text}")

            # ======================================================
            # PREPROCESS
            # ======================================================

            processed_text = self.preprocess_text(text)

            # ======================================================
            # PREDICT
            # ======================================================

            prediction = self.model.predict(
                processed_text,
                verbose=0
            )[0][0]

            print(f"Raw prediction score: {prediction}")

            # ======================================================
            # SIGMOID THRESHOLD
            # ======================================================

            predicted_class_index = (
                1 if prediction >= 0.5 else 0
            )

            confidence = float(prediction)

            print(f"Predicted class index: {predicted_class_index}")

            # ======================================================
            # DECODE LABEL
            # ======================================================

            if self.label_encoder is not None:

                # CASE 1:
                # label encoder is numpy array
                if isinstance(
                    self.label_encoder,
                    np.ndarray
                ):

                    label = self.label_encoder[
                        predicted_class_index
                    ]

                # CASE 2:
                # sklearn LabelEncoder
                else:

                    label = self.label_encoder.inverse_transform(
                        [predicted_class_index]
                    )[0]

            else:

                label = (
                    'spam'
                    if predicted_class_index == 1
                    else 'ham'
                )

            print(f"Final label: {label}")
            print(f"Confidence: {confidence}")

            print("========== END PREDICTION ==========\n")

            # ======================================================
            # RETURN RESULT
            # ======================================================

            return {
                'label': str(label),
                'confidence': confidence,
                'predicted_class_index': predicted_class_index,
                'raw_prediction': float(prediction)
            }

        except Exception as e:

            print(f"\n❌ Error during prediction: {str(e)}")

            import traceback
            traceback.print_exc()

            raise