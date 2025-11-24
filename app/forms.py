from django import forms
from django_recaptcha.fields import ReCaptchaField
from django_recaptcha.widgets import ReCaptchaV2Invisible



class ContactForm(forms.Form):
    fullname = forms.CharField(
        label="Full Name",
        max_length=50,
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'id': 'id_fullname',
            'placeholder': 'Full Name',
            'required': 'required'
        })
    )

    subject = forms.CharField(
        label="Subject",
        max_length=50,
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'id': 'id_subject',
            'placeholder': 'Subject',
            'required': 'required'
        })
    )
   

    email = forms.EmailField(
        label="Email",
        widget=forms.EmailInput(attrs={
            'class': 'form-control',
            'id': 'id_email',
            'placeholder': 'E-mail',
            'required': 'required'
        })
    )



    message = forms.CharField(
        label="Message",
        required=True,
        widget=forms.Textarea(attrs={
            'class': 'form-control',
            'id': 'id_message',
            'rows': 4,
            'placeholder': 'Write Message...'
        })
    )

    captcha = ReCaptchaField(widget=ReCaptchaV2Invisible())