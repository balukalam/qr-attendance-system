from flask import Flask, render_template, request, redirect, session

app = Flask(__name__)
app.secret_key = "secret123"

# Dummy login data
faculty_data = {"admin": "123"}
student_data = {"22A91A0501": "abc"}


# Home Page
@app.route('/')
def home():
    return render_template('index.html')


# Role Selection
@app.route('/role')
def role():
    return render_template('role.html')


# Faculty Login
@app.route('/faculty_login', methods=['GET', 'POST'])
def faculty_login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']

        if username in faculty_data and faculty_data[username] == password:
            session['role'] = 'faculty'
            return redirect('/faculty_dashboard')

    return render_template('faculty_login.html')


# Student Login
@app.route('/student_login', methods=['GET', 'POST'])
def student_login():
    if request.method == 'POST':
        session['role'] = 'student'
        return redirect('/student_dashboard')

    return render_template('student_login.html')


# Faculty Dashboard
@app.route('/faculty_dashboard')
def faculty_dashboard():
    if session.get('role') == 'faculty':
        return render_template('faculty_dashboard.html')
    return "Unauthorized"


# Student Dashboard
@app.route('/student_dashboard')
def student_dashboard():
    if session.get('role') == 'student':
        return render_template('student_dashboard.html')
    return "Unauthorized"


# Logout
@app.route('/logout')
def logout():
    session.clear()
    return redirect('/')


# Run
if __name__ == '__main__':
    app.run(debug=True)