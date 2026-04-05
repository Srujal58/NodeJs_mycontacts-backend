const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
//@desc Get a contact
//@route GET /api/contacts/:id
//@access Public

const getContact = asyncHandler(async(req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404).json({ message: "Contact not found" });
    throw new Error("Contact not found");
  }
  res.status(200).json(contact);
});  

//@desc Get all contacts
//@route GET /api/contacts
//@access Public

const getContacts = asyncHandler(async(req, res) => {
  const contacts = await Contact.find();
  res.status(200).json( contacts );
});


//@desc Create a new contact
//@route POST /api/contacts
//@access Public

const createContact = asyncHandler(async(req, res) => {
  console.log(" The request body is: ", req.body);
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400).json({ message: "Please fill all the fields" });
    throw new Error("Please fill all the fields");   
  }

  const contact = await Contact.create({
    name,
    email,
    phone
  });

  res.status(201).json(contact );
});

//@desc Update a contact
//@route PUT /api/contacts/:id
//@access Public

const updateContact = asyncHandler(async(req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404).json({ message: "Contact not found" });
    throw new Error("Contact not found");
  }
  const updatedContact = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.status(200).json(updatedContact);
});

//@desc Delete a contact
//@route DELETE /api/contacts/:id
//@access Public

const deleteContact = asyncHandler(async(req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404).json({ message: "Contact not found" });
    throw new Error("Contact not found");
  }
  await Contact.findByIdAndDelete(req.params.id);
  res.status(200).json(contact);
}) ;



module.exports = {
  getContacts, 
  getContact,
  createContact, 
  updateContact, 
  deleteContact
};