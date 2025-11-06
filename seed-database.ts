import { db } from './src/lib/db';

const samplePosts = [
  {
    title: "Understanding Diabetes: Types, Symptoms, and Management",
    content: `Diabetes is a chronic health condition that affects how your body turns food into energy. Most of the food you eat is broken down into sugar (also called glucose) and released into your bloodstream. When your blood sugar goes up, it signals your pancreas to release insulin. Insulin acts like a key to let the blood sugar into your body's cells for use as energy.

If you have diabetes, your body either doesn't make enough insulin or can't use the insulin it makes as well as it should. When there isn't enough insulin or cells stop responding to insulin, too much blood sugar stays in your bloodstream. Over time, that can cause serious health problems, such as heart disease, vision loss, and kidney disease.

There isn't a cure yet for diabetes, but losing weight, eating healthy food, and being active can really help. Taking medicine as needed, getting diabetes self-management education and support, and keeping health care appointments can also reduce the impact of diabetes on your life.

Type 1 diabetes is thought to be caused by an autoimmune reaction (the body attacks itself by mistake) that stops your body from making insulin. Approximately 5-10% of the people who have diabetes have type 1. Currently, no one knows how to prevent type 1 diabetes.

Type 2 diabetes begins with insulin resistance, a condition in which muscle, liver, and fat cells do not use insulin well. As a result, your body needs more insulin to help glucose enter cells. At first, the pancreas makes more insulin to keep up with the added demand. Over time, the pancreas can't make enough insulin, and blood glucose levels rise.

Gestational diabetes develops in pregnant women who have never had diabetes. If you have gestational diabetes, your baby could be at higher risk for health problems. Gestational diabetes usually goes away after your baby is born but increases your risk for type 2 diabetes later in life. Your baby is more likely to have obesity as a child or teen and develop type 2 diabetes later in life.

Managing diabetes involves monitoring blood sugar levels, taking medications as prescribed, maintaining a healthy diet, regular physical activity, and regular check-ups with healthcare providers. With proper management, people with diabetes can lead long, healthy lives.`,
    doctorName: "Dr. Sarah Johnson",
    tags: JSON.stringify(["diabetes", "blood sugar", "insulin", "chronic disease", "health management"]),
    category: "general"
  },
  {
    title: "Heart Health: Preventing Cardiovascular Disease",
    content: `Cardiovascular disease (CVD) is the leading cause of death globally, taking an estimated 17.9 million lives each year. CVD is a group of disorders of the heart and blood vessels and includes coronary heart disease, cerebrovascular disease, rheumatic heart disease, and other conditions. More than four out of five CVD deaths are due to heart attacks and strokes, and one-third of these deaths occur prematurely in people under 70 years of age.

The most important behavioral risk factors for heart disease and stroke are unhealthy diet, physical inactivity, tobacco use, and harmful use of alcohol. The effects of behavioral risk factors may show up in individuals as raised blood pressure, raised blood glucose, raised blood lipids, and overweight and obesity. These intermediate risks factors can be measured in primary care facilities and indicate an increased risk of heart attack, stroke, heart failure, and other complications.

Cessation of tobacco use, reduction of salt in the diet, eating more fruit and vegetables, regular physical activity, and avoiding harmful use of alcohol have been shown to reduce the risk of cardiovascular disease. In addition, drug treatment of diabetes, hypertension, and high blood lipids may be necessary to reduce cardiovascular risk and prevent heart attacks and strokes.

Some strategies for preventing heart disease include:

1. Eat a healthy diet: A balanced diet is crucial to a healthy heart. Limit salt, sugar, and saturated fats, and eat plenty of fresh fruit, vegetables, and whole grains.

2. Get regular physical activity: At least 30 minutes of regular physical activity every day helps to maintain cardiovascular fitness; at least 60 minutes on most days helps to maintain healthy weight.

3. Avoid tobacco use: Tobacco in every form is very harmful to health - cigarettes, cigars, pipes, or chewable tobacco. Exposure to secondhand tobacco smoke is also dangerous.

4. Avoid harmful use of alcohol: There is no safe level of drinking alcohol; consuming alcohol increases the risk of heart disease.

5. Manage stress: Stress can contribute to cardiovascular disease, and if left unmanaged, can lead to more serious complications.

6. Check and control your cardiovascular risk: Know your numbers - blood pressure, cholesterol, blood sugar, and body mass index (BMI).

Regular health check-ups can help identify risk factors early and allow for timely intervention. Remember, prevention is always better than cure when it comes to heart health.`,
    doctorName: "Dr. Michael Chen",
    tags: JSON.stringify(["heart health", "cardiovascular disease", "prevention", "lifestyle", "risk factors"]),
    category: "cardiology"
  },
  {
    title: "Mental Health Awareness: Recognizing and Managing Depression",
    content: `Depression is a common mental disorder affecting more than 264 million people worldwide. Unlike usual mood fluctuations, depression can be a serious health condition, especially if long-lasting and with moderate or severe intensity. It can cause the affected person to suffer greatly and function poorly at work, at school, and in the family. At its worst, depression can lead to suicide. Close to 800,000 people die due to suicide every year. Suicide is the second leading cause of death in 15-29-year-olds.

Although there are known, effective treatments for mental disorders, more than 75% of people in low- and middle-income countries receive no treatment. Barriers to effective care include a lack of resources, lack of trained health-care providers, and social stigma associated with mental disorders.

Depression is characterized by persistent sadness and a lack of interest or pleasure in previously rewarding or enjoyable activities. It can also disturb sleep and appetite; tiredness and poor concentration are common. Depression is a leading cause of disability worldwide and is a major contributor to the overall global burden of disease.

The symptoms of depression can include:

- Persistent sad, anxious, or empty mood
- Feelings of hopelessness or pessimism
- Irritability, frustration, or restlessness
- Feelings of guilt, worthlessness, or helplessness
- Loss of interest or pleasure in hobbies and activities
- Decreased energy, fatigue, or feeling slowed down
- Difficulty concentrating, remembering, or making decisions
- Difficulty sleeping, early-morning awakening, or oversleeping
- Changes in appetite or weight
- Thoughts of death or suicide, or suicide attempts

Depression can be treated effectively with psychological therapy, medication, or a combination of both. Lifestyle changes such as regular exercise, healthy eating, and adequate sleep can also help manage symptoms.

It's important to remember that depression is not a sign of weakness and that seeking help is a sign of strength. If you or someone you know is experiencing symptoms of depression, it's crucial to reach out to a healthcare professional. Early intervention can significantly improve outcomes and quality of life.

Support from family, friends, and community members also plays a vital role in recovery. Creating a supportive environment and reducing stigma around mental health can encourage more people to seek the help they need.`,
    doctorName: "Dr. Emily Rodriguez",
    tags: JSON.stringify(["mental health", "depression", "psychology", "therapy", "wellness"]),
    category: "mental-health"
  },
  {
    title: "Women's Health: Understanding Menopause and Its Management",
    content: `Menopause is a natural biological process that marks the end of a woman's menstrual cycles. It's diagnosed after you've gone 12 months without a menstrual period. Menopause can happen in your 40s or 50s, but the average age is 51 in the United States. Menopause is a natural biological process. But the physical symptoms, such as hot flashes, and emotional symptoms of menopause may disrupt your sleep, lower your energy, or affect emotional health.

There are many effective treatments available, from lifestyle adjustments to hormone therapy. The signs and symptoms of menopause are enough to disrupt your life, but they also indicate that your body is transitioning. Common symptoms include:

- Irregular periods
- Vaginal dryness
- Hot flashes
- Chills
- Night sweats
- Sleep problems
- Mood changes
- Weight gain and slowed metabolism
- Thinning hair and dry skin
- Loss of breast fullness

Symptoms, including changes in menstruation, are different for every woman. Most likely, you'll experience some irregularity in your periods before they end. Skipping periods during perimenopause is common and expected. Often, menstrual periods will skip a month and return, or skip several months and then start monthly cycles again for a few months. Periods also tend to happen on shorter cycles, so they are closer together. Despite irregular periods, pregnancy is possible. If you've skipped a period but aren't sure you've started the menopausal transition, consider a pregnancy test.

Management of menopausal symptoms varies from woman to woman. Some women need no treatment, while others may need hormone therapy or other medications. Lifestyle approaches can help, including:

- Eating a balanced diet
- Maintaining a healthy weight
- Regular exercise
- Stress reduction techniques
- Getting enough sleep
- Avoiding triggers for hot flashes (caffeine, alcohol, spicy foods)

Hormone therapy is the most effective treatment for hot flashes and other menopausal symptoms. However, it's not suitable for everyone. Your doctor can help you weigh the benefits and risks based on your individual health profile.

Remember, menopause is a natural phase of life, not a medical condition. With the right support and management strategies, you can navigate this transition with confidence and maintain your quality of life.`,
    doctorName: "Dr. Lisa Thompson",
    tags: JSON.stringify(["women's health", "menopause", "hormones", "aging", "wellness"]),
    category: "women-health"
  },
  {
    title: "Men's Health: Prostate Cancer Prevention and Early Detection",
    content: `Prostate cancer is one of the most common types of cancer in men. It usually grows slowly and initially remains confined to the prostate gland, where it may not cause serious harm. While some types of prostate cancer grow slowly and may need minimal or even no treatment, other types are aggressive and can spread quickly.

Prostate cancer that's detected early — when it's still confined to the prostate gland — has a better chance of successful treatment. The exact cause of prostate cancer is unclear, but risk factors include:

- Age: Risk increases with age, particularly after age 50
- Race: African American men have a higher risk
- Family history: Having a father or brother with prostate cancer increases risk
- Obesity: Obese men diagnosed with prostate cancer may be more likely to have advanced disease

Symptoms of prostate cancer may not appear in the early stages. More advanced prostate cancer may cause signs and symptoms such as:

- Trouble urinating
- Decreased force in the stream of urine
- Blood in the urine
- Blood in the semen
- Bone pain
- Losing weight without trying
- Erectile dysfunction

Making healthy lifestyle choices can reduce your risk of prostate cancer:

- Eat a healthy diet full of fruits and vegetables
- Choose healthy foods over supplements
- Exercise most days of the week
- Maintain a healthy weight
- Talk to your doctor about your risk

Screening for prostate cancer is controversial. Some medical organizations recommend men consider prostate cancer screening in their 50s, or earlier for men with risk factors. Discuss your particular situation and the benefits and risks of screening with your doctor.

If prostate cancer is detected, treatment options depend on various factors, including how fast the cancer is growing, how much it has spread, your overall health, and the potential benefits and side effects of treatment. Options may include surgery, radiation therapy, hormone therapy, chemotherapy, immunotherapy, or active surveillance.

Remember, early detection is key to successful treatment. Regular check-ups and being aware of changes in your body can help catch prostate cancer in its early stages when it's most treatable.`,
    doctorName: "Dr. James Wilson",
    tags: JSON.stringify(["men's health", "prostate cancer", "cancer prevention", "screening", "urology"]),
    category: "men-health"
  }
];

async function seedDatabase() {
  try {
    console.log('Starting to seed database with sample posts...');
    
    for (const post of samplePosts) {
      const existingPost = await db.post.findFirst({
        where: { title: post.title }
      });
      
      if (!existingPost) {
        await db.post.create({
          data: post
        });
        console.log(`Created post: ${post.title}`);
      } else {
        console.log(`Post already exists: ${post.title}`);
      }
    }
    
    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await db.$disconnect();
  }
}

seedDatabase();