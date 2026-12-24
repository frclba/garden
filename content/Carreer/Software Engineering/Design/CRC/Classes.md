---
tags:
  - area/tech
  - context/design
---
[[CRC Model]]

**A class is a small employee. It has a name, a job, secrets it keeps, and a short list of colleagues. If you can't write its job on an index card, fire it.**

Kent Beck and Ward Cunningham used real index cards. They published the method at OOPSLA in 1989, in a paper on teaching people to think in objects. The small card is the trick: when the paper runs out, the class is too big.

## The card

| **Order** | |
| --- | --- |
| **Responsibilities** | **Collaborators** |
| Knows its lines and total | Line |
| Knows if it was paid | Payment |
| Decides if it can be cancelled | Shipment |

Three responsibilities is healthy. Five is a warning. Seven is two classes in one coat.

## Finding them

1. **Underline the nouns** in the story the client tells. Customer, order, invoice, refund.
2. **Kill the attributes.** A noun with no behaviour is a field. "Address" is a string until you have to validate, compare or price by it.
3. **Hunt the missing noun.** The best class is often the one nobody said: Reservation, Quote, Enrolment. When three classes argue over who owns a rule, a fourth is hiding.
4. **Name it plainly.** `Manager`, `Helper`, `Processor` and `Util` mean you haven't decided yet.
5. **Act it out.** Each person holds a card. Say the scenario aloud: "Ana cancels on Tuesday." Whoever has the answer lifts the card. Silence is a hole in the design.

## Behaviour beats data

A class full of getters and setters is a struct with extra steps. Martin Fowler named this the anemic domain model in 2003: the objects look right and all the thinking happens somewhere else.

```python
# Asks for the data, then decides for it. The rule leaks everywhere.
if order.status == "paid" and not order.shipped_at:
    order.status = "cancelled"

# Tells the object what you want. The rule lives in one place.
order.cancel()
```

The rule is **tell, don't ask**. The first version gets copied into six files, and one of them forgets `shipped_at`.

## The smells

* **God class.** Everything collaborates with it. Split it by who asks for changes: accounting, support, shipping.
* **Siamese twins.** Two classes that always change together. Merge them.
* **Feature envy.** A method that touches another object's data more than its own. Move it there.
* **Train wreck.** `order.customer.address.country.tax`. Every dot is a dependency. Ask `order.tax()`.
* **Inheritance for reuse.** A square that extends a rectangle breaks the day someone sets the width. Hold a part instead of becoming a child.

## The one-breath test

Say it: "This class ___ ." One verb, no "and". `Invoice` *calculates what is owed*. If you need "and", you found the cut line.

Do it to the biggest file in your project tonight. Write its card. You will see the two classes inside it before you finish the list.

---
Related: [[Responsibilities]], [[Collaborations]], [[Producer-Consumer with a published interface.]], [[Simple Design]], [[how_to_software_engineer|How to Software Engineer]], [[THE MAGICAL NUMBER SEVEN]]
