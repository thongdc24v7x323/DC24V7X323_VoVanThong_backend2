const MongoDB = require("../utils/mongodb.util");
const ContactService = require("../services/contact.service");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
  if (!req.body?.name) return next(new ApiError(400, "Name is required"));
  try {
    const client = await MongoDB.connect();
    const service = new ContactService(client);
    const result = await service.create(req.body);
    return res.send(result);
  } catch (err) { return next(err); }
};

exports.findAll = async (req, res, next) => {
  let documents = [];
  try {
    const client = await MongoDB.connect();
    const service = new ContactService(client);

    const name = req.query.name;
    if (name) documents = await service.findByName(name);
    else documents = await service.find({});
    return res.send(documents);
  } catch (err) { return next(err); }
};

exports.findOne = async (req, res, next) => {
  try {
    const client = await MongoDB.connect();
    const service = new ContactService(client);
    const document = await service.findById(req.params.id);
    if (!document) return next(new ApiError(404, "Not found"));
    return res.send(document);
  } catch (err) { return next(err); }
};

exports.update = async (req, res, next) => {
  if (Object.keys(req.body).length === 0) return next(new ApiError(400, "Empty data"));
  try {
    const client = await MongoDB.connect();
    const service = new ContactService(client);
    const result = await service.update(req.params.id, req.body);
    if (!result) return next(new ApiError(404, "Not found"));
    return res.send(result);
  } catch (err) { return next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    const client = await MongoDB.connect();
    const service = new ContactService(client);
    const result = await service.delete(req.params.id);
    if (!result) return next(new ApiError(404, "Not found"));
    return res.send({ message: "Deleted" });
  } catch (err) { return next(err); }
};

exports.findAllFavorite = async (req, res, next) => {
  try {
    const client = await MongoDB.connect();
    const service = new ContactService(client);
    const docs = await service.findFavorite();
    return res.send(docs);
  } catch (err) { return next(err); }
};

exports.deleteAll = async (req, res, next) => {
  try {
    const client = await MongoDB.connect();
    const service = new ContactService(client);
    const count = await service.deleteAll();
    return res.send({ deleted: count });
  } catch (err) { return next(err); }
};