from flask import Flask, jsonify, render_template, request

app = Flask(__name__)


products = [
    {"id": 1, "name": "Apple iPhone 14", "price": "₹10799", "desc": "Smartphone from Apple"},
    {"id": 2, "name": "Samsung Galaxy S22", "price": "₹10699", "desc": "Android phone by Samsung"},
    {"id": 3, "name": "Google Pixel 7", "price": "₹10599", "desc": "Pure Android experience"},
    {"id": 4, "name": "Dell XPS 13", "price": "₹10999", "desc": "Compact and powerful laptop"},
    {"id": 5, "name": "Apple MacBook Pro", "price": "₹11299", "desc": "Powerful laptop from Apple"},
    {"id": 6, "name": "Sony WH-1000XM4", "price": "₹11349", "desc": "Noise-cancelling headphones"},
]

@app.route('/')
def index():
    return render_template("index.html", title="Product Search")

@app.route('/api/products')
def get_products():
    query = request.args.get('q', '').lower()
    if query:
        filtered = [p for p in products if query in p['name'].lower()]
    else:
        filtered = products
    return jsonify(filtered)

if __name__ == '__main__':
    app.run(debug=True)
