from django.conf import settings
from django.shortcuts import get_object_or_404, render

from app.models import Service

# Create your views here.
def custom_404_view(request, exception):
    return render(request, 'error-404.html', status=404)


def home(request): 
    services = Service.objects.all()[:3]

    context = {
        'services':services,
    } 

    return render(request, 'home.html',context)


def contact(request): 
    context = {
        "RECAPTCHA_PUBLIC_KEY": settings.RECAPTCHA_PUBLIC_KEY,
       
    }
    return render(request, 'front/contact.html',context)

def faqs(request): 
    return render(request, 'front/faqs.html')

def services(request):
    services = Service.objects.all() 

    context = {
        'services':services,
    }
    return render(request,  'front/services.html',context)

def service_detail(request, slug):
    service = get_object_or_404(Service, slug=slug)
    services = Service.objects.all()
    bullets = service.bullets.all()  # ✅ This uses the related_name from ForeignKey

    context = {
        'service': service,
        'services': services,
        'bullets': bullets,
    }

    return render(request, 'front/service-detail.html', context)

def about(request): 
    return render(request, 'front/about.html')




from django.http import JsonResponse
from django.core.mail import EmailMultiAlternatives,BadHeaderError
from django.template.loader import render_to_string
from django.views.decorators.http import require_POST
from .forms import ContactForm


@require_POST
def submit_form(request):
    form = ContactForm(request.POST)
    if form.is_valid():
        # Extract cleaned data
        data = form.cleaned_data
        context = {
            'fullname': data['fullname'],
            'email': data['email'],
            'subject': data['subject'],
            'message': data['message'],
        }

        # Render email HTML content
        subject = data['subject']
        from_email = data['email']  # Sender: user who submitted the form
        to_email = [settings.CONTACT_EMAIL]  # Recipient: your business email
        html_content = render_to_string('emails/message_email.html', context)

    

        try:
            # Create and send email
            email = EmailMultiAlternatives(subject, "", from_email, to_email,reply_to=[data['email']])
            email.attach_alternative(html_content, "text/html")
            email.send()

             # 2. Confirmation email to the user
            subject_user = "Your Message Request Has Been Received"
            html_user = render_to_string('emails/message_confirmation.html', context)
            email_user = EmailMultiAlternatives(
                subject_user,
                "",  # fallback plain text
                settings.CONTACT_EMAIL,
                [data['email']]
            )
            email_user.attach_alternative(html_user, "text/html")
            email_user.send()

            return JsonResponse({'status': 'success', 'message': 'Message submitted successfully, We’ll contact you soon!.A confirmation has been sent to your email.'})
        except BadHeaderError:
            return JsonResponse({'status': 'error', 'message': 'Invalid header found.'}, status=500)
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': 'Failed to send email. Please try again later.'}, status=500)

    else:
        return JsonResponse({'status': 'error', 'errors': form.errors}, status=400)