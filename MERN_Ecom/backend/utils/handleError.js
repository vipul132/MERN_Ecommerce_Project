class HandleError extends Error{
    constructor(message, statusCode){
        super(message);
        this.statusCode = statusCode;
        Error.captureStackTrace(this, this.consrtructor)
    }
}

export default HandleError